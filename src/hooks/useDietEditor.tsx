import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import type { FoodSelection } from "@/components/common/FoodSheet"
import type { PlannedStatus } from "@/components/screens/diet-editor/PlannedVersusGoal"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import { useCreateDiet } from "@/hooks/mutations/diet/use-create-diet"
import { useUpdateDiet } from "@/hooks/mutations/diet/use-update-diet"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDiet } from "@/hooks/queries/diet/use-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useDietPreference } from "@/hooks/queries/diet/use-diet-preference"
import { useNutritionProgress } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { useMealTypeOptions } from "@/hooks/use-meal-type-options"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/lib/query/refetch-enabled-queries"
import { toast } from "@/lib/toast"
import { useCustomMealTypes } from "@/stores/custom-meal-types"
import type {
  MealDraft,
  MealFoodDraft,
  MealRecipeDraft,
} from "@/types/diet-draft"
import type { MealTypeOption } from "@/types/meal-type"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildDietInput } from "@/utils/diets/build-diet-input"
import {
  calculateFoodDraftCalories,
  calculateMealDraftCalories,
} from "@/utils/diets/calculate-meal-draft-calories"
import { createMealDraftsFromDiet } from "@/utils/diets/create-meal-drafts-from-diet"
import { getCalorieGap } from "@/utils/diets/get-calorie-gap"
import { validateDietDraft } from "@/utils/diets/validate-diet-draft"
import { maskClock } from "@/utils/masks/mask-clock"
import { getSuggestedMealTypeIds } from "@/utils/meals/get-suggested-meal-type-ids"
import { pickMealIcon } from "@/utils/meals/pick-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"

export type DietEditorMode = "new" | "edit"

interface Draft {
  name: string
  meals: MealDraft[]
}

interface FoodPickerTarget {
  mealKey: string
  recipeKey?: string
}

interface MealSettingsState {
  mealKey: string
  time: string
  error?: string
}

const sortByTime = (meals: MealDraft[]) =>
  [...meals].sort((first, second) => first.time.localeCompare(second.time))

const toMealDraft = (key: string, option: MealTypeOption): MealDraft => ({
  key,
  typeId: option.id,
  name: option.name,
  time: option.defaultTime,
  foods: [],
  recipes: [],
})

const useDietEditor = (mode: DietEditorMode) => {
  const isNew = mode === "new"
  const { dietId: requestedDietId } = useLocalSearchParams<{
    dietId?: string
  }>()
  const { unitSystem } = useUnitSystem()
  const preference = useDietPreference()
  const activeDiet = useActiveDiet()
  const requestedDiet = useDiet(requestedDietId ?? "")
  const editedDiet = requestedDietId ? requestedDiet : activeDiet
  const editedDietId = isNew ? "" : (editedDiet.data?.id ?? "")
  const dietMeals = useDietMeals(editedDietId)
  const progress = useNutritionProgress(toApiDate(nowInTimezone()))
  const mealTypeOptions = useMealTypeOptions()
  const addCustomMealType = useCustomMealTypes(state => state.add)
  const createDiet = useCreateDiet()
  const updateDiet = useUpdateDiet()
  const keySequence = useRef(0)
  const initialDraftRef = useRef<string | null>(null)

  const [draft, setDraft] = useState<Draft | null>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [expandedMealKeys, setExpandedMealKeys] = useState<string[]>([])
  const [foodPickerTarget, setFoodPickerTarget] =
    useState<FoodPickerTarget | null>(null)
  const [isAddMealOpen, setIsAddMealOpen] = useState(false)
  const [isCreateMealRequested, setIsCreateMealRequested] = useState(false)
  const [isCreateMealOpen, setIsCreateMealOpen] = useState(false)
  const [mealSettings, setMealSettings] = useState<MealSettingsState | null>(
    null,
  )
  const [isDiscardOpen, setIsDiscardOpen] = useState(false)

  const createKey = (prefix: string) => {
    keySequence.current += 1

    return `${prefix}-${keySequence.current}`
  }

  const isReady = isNew
    ? preference.isSuccess
    : editedDiet.isSuccess && dietMeals.isSuccess

  useEffect(() => {
    if (!isReady || draft) return

    const initialDraft: Draft = isNew
      ? {
          name: "",
          meals: sortByTime(
            mealTypeOptions
              .filter(option =>
                getSuggestedMealTypeIds({
                  mealsPerDay: preference.data?.mealsPerDay ?? 0,
                  options: mealTypeOptions,
                }).includes(option.id),
              )
              .map(option => toMealDraft(`meal-${option.id}`, option)),
          ),
        }
      : {
          name: editedDiet.data?.name ?? "",
          meals: createMealDraftsFromDiet({
            meals: dietMeals.data ?? [],
            mealTypeOptions,
            unitSystem,
          }),
        }

    initialDraftRef.current = JSON.stringify(initialDraft)
    setDraft(initialDraft)
    setExpandedMealKeys(isNew ? initialDraft.meals.map(meal => meal.key) : [])
  }, [
    isReady,
    draft,
    isNew,
    mealTypeOptions,
    preference.data,
    editedDiet.data,
    dietMeals.data,
    unitSystem,
  ])

  const meals = draft?.meals ?? []

  const updateMeals = (update: (currentMeals: MealDraft[]) => MealDraft[]) =>
    setDraft(currentDraft =>
      currentDraft
        ? { ...currentDraft, meals: update(currentDraft.meals) }
        : currentDraft,
    )

  const updateMeal = (mealKey: string, patch: Partial<MealDraft>) =>
    updateMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey ? { ...meal, ...patch } : meal,
      ),
    )

  const updateRecipe = (
    mealKey: string,
    recipeKey: string,
    patch: Partial<MealRecipeDraft>,
  ) =>
    updateMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.map(recipe =>
                recipe.key === recipeKey ? { ...recipe, ...patch } : recipe,
              ),
            }
          : meal,
      ),
    )

  const expandMeal = (mealKey: string) =>
    setExpandedMealKeys(keys =>
      keys.includes(mealKey) ? keys : [...keys, mealKey],
    )

  const toggleMeal = (mealKey: string) =>
    setExpandedMealKeys(keys =>
      keys.includes(mealKey)
        ? keys.filter(key => key !== mealKey)
        : [...keys, mealKey],
    )

  const addMealFromOption = (option: MealTypeOption) => {
    const mealKey = createKey("meal")

    updateMeals(currentMeals =>
      sortByTime([...currentMeals, toMealDraft(mealKey, option)]),
    )
    expandMeal(mealKey)
  }

  const removeFood = (meal: MealDraft, food: MealFoodDraft) => {
    const foodIndex = meal.foods.findIndex(
      currentFood => currentFood.foodId === food.foodId,
    )

    updateMeal(meal.key, {
      foods: meal.foods.filter(
        currentFood => currentFood.foodId !== food.foodId,
      ),
    })
    toast.removed(DIET_EDITOR_COPY.describeRemovedFood(food.name), {
      label: DIET_EDITOR_COPY.undo,
      onClick: () =>
        updateMeals(currentMeals =>
          currentMeals.map(currentMeal => {
            if (currentMeal.key !== meal.key) return currentMeal
            if (currentMeal.foods.some(item => item.foodId === food.foodId))
              return currentMeal

            const foods = [...currentMeal.foods]
            foods.splice(foodIndex, 0, food)

            return { ...currentMeal, foods }
          }),
        ),
    })
  }

  const addRecipe = (mealKey: string) => {
    updateMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: [
                ...meal.recipes,
                { key: createKey("recipe"), name: "", ingredients: [] },
              ],
            }
          : meal,
      ),
    )
    expandMeal(mealKey)
  }

  const removeRecipe = (mealKey: string, recipeKey: string) =>
    updateMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.filter(recipe => recipe.key !== recipeKey),
            }
          : meal,
      ),
    )

  const addFoodToTarget = ({ food, grams }: FoodSelection) => {
    const target = foodPickerTarget
    const meal = meals.find(currentMeal => currentMeal.key === target?.mealKey)

    if (!target || !meal) {
      setFoodPickerTarget(null)
      return
    }

    const foodDraft: MealFoodDraft = {
      foodId: food.id,
      name: food.name,
      grams,
      caloriesPer100g: food.macros.caloriesPer100g,
    }

    if (target.recipeKey) {
      const recipe = meal.recipes.find(
        currentRecipe => currentRecipe.key === target.recipeKey,
      )

      if (
        recipe?.ingredients.some(ingredient => ingredient.foodId === food.id)
      ) {
        toast.error(DIET_EDITOR_COPY.duplicatedIngredient)
        return
      }

      updateRecipe(meal.key, target.recipeKey, {
        ingredients: [...(recipe?.ingredients ?? []), foodDraft],
      })
      setFoodPickerTarget(null)
      return
    }

    if (meal.foods.some(currentFood => currentFood.foodId === food.id)) {
      toast.error(DIET_EDITOR_COPY.duplicatedFood)
      return
    }

    updateMeal(meal.key, { foods: [...meal.foods, foodDraft] })
    setFoodPickerTarget(null)
  }

  const saveMealSettings = () => {
    if (!mealSettings) return

    const { mealKey, time } = mealSettings
    const isDuplicated = meals.some(
      meal => meal.key !== mealKey && meal.time === time,
    )

    if (!isValidClock(time) || isDuplicated) {
      setMealSettings({
        ...mealSettings,
        error: isDuplicated
          ? DIET_EDITOR_COPY.mealSettings.duplicatedTime
          : DIET_EDITOR_COPY.mealSettings.invalidTime,
      })
      return
    }

    updateMeals(currentMeals =>
      sortByTime(
        currentMeals.map(meal =>
          meal.key === mealKey ? { ...meal, time } : meal,
        ),
      ),
    )
    setMealSettings(null)
  }

  const removeMeal = () => {
    if (!mealSettings) return

    updateMeals(currentMeals =>
      currentMeals.filter(meal => meal.key !== mealSettings.mealKey),
    )
    setMealSettings(null)
  }

  const submit = () => {
    if (!draft) return

    const nextErrors = validateDietDraft(draft.meals)

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error(DIET_EDITOR_COPY.reviewFields)
      return
    }

    const input = buildDietInput({
      name: draft.name,
      meals: draft.meals,
      unitSystem,
    })
    const callbacks = {
      onSuccess: () => {
        toast.success(
          isNew ? DIET_EDITOR_COPY.created : DIET_EDITOR_COPY.updated,
        )
        router.back()
      },
      onError: (error: Error) => toast.error(error.message),
    }

    if (isNew) {
      createDiet.mutate(input, callbacks)
      return
    }

    updateDiet.mutate({ dietId: editedDietId, diet: input }, callbacks)
  }

  const isDirty =
    draft !== null && JSON.stringify(draft) !== initialDraftRef.current

  const cancel = () => {
    if (isDirty) {
      setIsDiscardOpen(true)
      return
    }

    router.back()
  }

  const plannedCalories = meals.reduce(
    (total, meal) => total + calculateMealDraftCalories(meal),
    0,
  )
  const targetCalories = pickProgress(progress.data, "calories")?.target ?? 0
  const gap = getCalorieGap(plannedCalories, targetCalories)

  const describePlannedStatus = (): {
    status: PlannedStatus
    label: string
  } => {
    if (targetCalories <= 0)
      return { status: "noTarget", label: DIET_EDITOR_COPY.noTarget }
    if (gap.direction === "within")
      return { status: "onTarget", label: DIET_EDITOR_COPY.onTarget }
    if (gap.direction === "above")
      return {
        status: "over",
        label: DIET_EDITOR_COPY.describeExceeded(formatNumber(gap.difference)),
      }

    return {
      status: "under",
      label: DIET_EDITOR_COPY.describeRemaining(formatNumber(gap.difference)),
    }
  }

  const plannedStatus = describePlannedStatus()
  const usedTypeIds = meals.map(meal => meal.typeId)
  const settingsMeal = meals.find(meal => meal.key === mealSettings?.mealKey)
  const loadError = isNew
    ? preference.error
    : (editedDiet.error ?? dietMeals.error)
  const hasNoDietToEdit = !isNew && editedDiet.isSuccess && !editedDiet.data

  return {
    title: isNew ? DIET_EDITOR_COPY.newTitle : DIET_EDITOR_COPY.editTitle,
    cancelLabel: isNew
      ? DIET_EDITOR_COPY.cancelNew
      : DIET_EDITOR_COPY.cancelEdit,
    submitLabel: isNew ? DIET_EDITOR_COPY.saveNew : DIET_EDITOR_COPY.saveEdit,
    isPending: !draft && !loadError && !hasNoDietToEdit,
    errorMessage: hasNoDietToEdit
      ? DIET_EDITOR_COPY.noActiveDiet
      : loadError?.message,
    refresh: () => refetchEnabledQueries([preference, editedDiet, dietMeals]),
    onCancel: cancel,
    name: {
      value: draft?.name ?? "",
      onChangeText: (name: string) =>
        setDraft(currentDraft =>
          currentDraft ? { ...currentDraft, name } : currentDraft,
        ),
    },
    planned: {
      plannedLabel: formatNumber(plannedCalories),
      targetLabel:
        targetCalories > 0
          ? DIET_EDITOR_COPY.describeTarget(formatNumber(targetCalories))
          : "",
      progress: targetCalories > 0 ? plannedCalories / targetCalories : 0,
      status: plannedStatus.status,
      statusLabel: plannedStatus.label,
    },
    mealsError: errors.meals,
    meals: meals.map(meal => ({
      key: meal.key,
      name: meal.name,
      time: meal.time,
      icon: pickMealIcon(parseClockToSeconds(meal.time)),
      kcalLabel: DIET_EDITOR_COPY.describeKcal(
        formatNumber(calculateMealDraftCalories(meal)),
      ),
      isExpanded: expandedMealKeys.includes(meal.key),
      error: errors[`${meal.key}.time`] ?? errors[`${meal.key}.foods`],
      onToggle: () => toggleMeal(meal.key),
      onOpenSettings: () =>
        setMealSettings({ mealKey: meal.key, time: meal.time }),
      foods: meal.foods.map(food => ({
        key: food.foodId,
        name: food.name,
        amountLabel: formatFoodAmount(
          fromGrams(food.grams, unitSystem),
          unitSystem,
        ),
        kcalLabel: formatNumber(calculateFoodDraftCalories(food)),
        onRemove: () => removeFood(meal, food),
      })),
      onReorderFoods: (from: number, to: number) => {
        const foods = [...meal.foods]
        const [movedFood] = foods.splice(from, 1)

        if (!movedFood) return

        foods.splice(to, 0, movedFood)
        updateMeal(meal.key, { foods })
      },
      recipes: meal.recipes.map(recipe => ({
        key: recipe.key,
        recipe,
        nameError: errors[`${recipe.key}.name`],
        ingredientsError: errors[`${recipe.key}.ingredients`],
        onChangeName: (recipeName: string) =>
          updateRecipe(meal.key, recipe.key, { name: recipeName }),
        onRemove: () => removeRecipe(meal.key, recipe.key),
        onAddIngredient: () =>
          setFoodPickerTarget({ mealKey: meal.key, recipeKey: recipe.key }),
        onRemoveIngredient: (foodId: string) =>
          updateRecipe(meal.key, recipe.key, {
            ingredients: recipe.ingredients.filter(
              ingredient => ingredient.foodId !== foodId,
            ),
          }),
      })),
      actions: {
        mealName: meal.name,
        hasItems: meal.foods.length > 0 || meal.recipes.length > 0,
        onAddFood: () => setFoodPickerTarget({ mealKey: meal.key }),
        onAddRecipe: () => addRecipe(meal.key),
      },
    })),
    onAddMeal: () => setIsAddMealOpen(true),
    isSubmitting: createDiet.isPending || updateDiet.isPending,
    onSubmit: submit,
    foodSheet: {
      visible: foodPickerTarget !== null,
      onClose: () => setFoodPickerTarget(null),
      confirmLabel: foodPickerTarget?.recipeKey
        ? DIET_EDITOR_COPY.addToRecipe
        : DIET_EDITOR_COPY.addToMeal,
      onConfirm: addFoodToTarget,
    },
    addMealSheet: {
      visible: isAddMealOpen,
      options: mealTypeOptions
        .filter(option => !usedTypeIds.includes(option.id))
        .sort((first, second) =>
          first.defaultTime.localeCompare(second.defaultTime),
        )
        .map(option => ({
          id: option.id,
          name: option.name,
          time: option.defaultTime,
        })),
      onSelect: (optionId: string) => {
        const option = mealTypeOptions.find(item => item.id === optionId)

        setIsAddMealOpen(false)
        if (option) addMealFromOption(option)
      },
      onCreate: () => {
        setIsCreateMealRequested(true)
        setIsAddMealOpen(false)
      },
      onClose: () => setIsAddMealOpen(false),
      onDismiss: () => {
        if (!isCreateMealRequested) return

        setIsCreateMealRequested(false)
        setIsCreateMealOpen(true)
      },
    },
    createMealSheet: {
      visible: isCreateMealOpen,
      options: mealTypeOptions,
      onClose: () => setIsCreateMealOpen(false),
      onCreate: (input: Parameters<typeof addCustomMealType>[0]) => {
        const createdMealType = addCustomMealType(input)

        setIsCreateMealOpen(false)
        addMealFromOption({ ...createdMealType, isCustom: true })
      },
    },
    mealSettingsSheet: {
      visible: mealSettings !== null,
      title: settingsMeal?.name ?? "",
      time: mealSettings?.time ?? "",
      timeError: mealSettings?.error,
      onChangeTime: (time: string) =>
        setMealSettings(current =>
          current
            ? { ...current, time: maskClock(time), error: undefined }
            : current,
        ),
      onSave: saveMealSettings,
      onRemove: removeMeal,
      onClose: () => setMealSettings(null),
    },
    discardSheet: {
      visible: isDiscardOpen,
      onClose: () => setIsDiscardOpen(false),
      onConfirm: () => {
        setIsDiscardOpen(false)
        router.back()
      },
    },
  }
}

export type DietEditorState = ReturnType<typeof useDietEditor>

export default useDietEditor
