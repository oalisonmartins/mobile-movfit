import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import type { DietPortionPlan } from "@/domain/types/diet-portion-plan"
import type {
  DraftMeal,
  DraftMealFood,
  DraftMealPlannedFood,
  DraftMealRecipe,
} from "@/domain/types/draft-diet"
import { FoodSelection } from "@/domain/types/food-selection"
import type { MealTypeOption } from "@/domain/types/meal-type"
import { PlannedStatus } from "@/domain/types/planned-status"
import { refetchEnabledQueries } from "@/infrastructure/lib/query/refetch-enabled-queries"
import { toast } from "@/infrastructure/lib/toast"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { useActiveDiet } from "@/presentation/hooks/data/diet/use-active-diet"
import { useCreateDiet } from "@/presentation/hooks/data/diet/use-create-diet"
import { useDiet } from "@/presentation/hooks/data/diet/use-diet"
import { useDietMeals } from "@/presentation/hooks/data/diet/use-diet-meals"
import { useDietPortionsPreview } from "@/presentation/hooks/data/diet/use-diet-portions-preview"
import { useDietPreference } from "@/presentation/hooks/data/diet/use-diet-preference"
import { useUpdateDiet } from "@/presentation/hooks/data/diet/use-update-diet"
import { useNutritionProgress } from "@/presentation/hooks/data/nutrition/use-nutrition-progress"
import { useDebouncedValue } from "@/presentation/hooks/use-debounced-value"
import { useMealTypeOptions } from "@/presentation/hooks/use-meal-type-options"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useCustomMealType } from "@/presentation/stores/custom-meal-type"
import { isValidClock } from "@/utils/dates/is-valid-clock"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildDietInput } from "@/utils/diets/build-diet-input"
import { buildDietPortionsInput } from "@/utils/diets/build-diet-portions-input"
import { buildMealMacros } from "@/utils/diets/build-meal-macros"
import { calculateDraftMealCalories } from "@/utils/diets/calculate-draft-meal-calories"
import { calculateDraftFoodCalories } from "@/utils/diets/calculate-draft-meal-calories/calculate-draft-food-calories"
import { createMealDraftsFromDiet } from "@/utils/diets/create-meal-drafts-from-diet"
import { describeMealGuidance } from "@/utils/diets/describe-meal-guidance"
import { describeMealStatus } from "@/utils/diets/describe-meal-status"
import { describeRemainingDayMacros } from "@/utils/diets/describe-remaining-day-macros"
import { findPlannedMeal } from "@/utils/diets/find-planned-meal"
import { formatHouseholdMeasure } from "@/utils/diets/format-household-measure"
import { getCalorieGap } from "@/utils/diets/get-calorie-gap"
import { validateDietDraft } from "@/utils/diets/validate-diet-draft"
import { maskClock } from "@/utils/masks/mask-clock"
import { getSuggestedMealTypeIds } from "@/utils/meals/get-suggested-meal-type-ids"
import { pickMealIcon } from "@/utils/meals/pick-meal-icon"
import { formatNumber } from "@/utils/numbers/format-number"
import { pickProgress } from "@/utils/nutrition/pick-progress"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"

export type DietEditorMode = "new" | "edit"

interface Draft {
  name: string
  meals: DraftMeal[]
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

const EMPTY_MEALS: DraftMeal[] = []
const PORTIONS_PREVIEW_DELAY_IN_MS = 600
const GRAMS_REFERENCE = 100
const VISIBLE_SUGGESTIONS = 2

const applyPlannedAmounts = (meals: DraftMeal[], plan: DietPortionPlan) => {
  let hasChanged = false

  const plannedMeals = meals.map(meal => {
    const plannedMeal = findPlannedMeal(plan, meal)

    if (!plannedMeal) return meal

    const foods = meal.foods.map(food => {
      if (!food.isAmountAutomatic) return food

      const plannedFood = plannedMeal.foods.find(
        item => item.food.id === food.foodId,
      )

      if (!plannedFood) return food

      const grams = toGrams(plannedFood.amount, plan.unitSystem)
      const caloriesPer100g =
        food.caloriesPer100g > 0 || grams <= 0
          ? food.caloriesPer100g
          : (plannedFood.nutrients.calories * GRAMS_REFERENCE) / grams

      if (grams === food.grams && caloriesPer100g === food.caloriesPer100g)
        return food

      hasChanged = true

      return { ...food, grams, caloriesPer100g }
    })

    return { ...meal, foods }
  })

  return hasChanged ? plannedMeals : null
}

const sortByTime = (meals: DraftMeal[]) =>
  [...meals].sort((first, second) => first.time.localeCompare(second.time))

const toMealDraft = (key: string, option: MealTypeOption): DraftMeal => ({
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
  const addCustomMealType = useCustomMealType(({ actions }) => actions.create)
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
  const [renamingName, setRenamingName] = useState<string | null>(null)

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
    setExpandedMealKeys(
      isNew && initialDraft.meals[0] ? [initialDraft.meals[0].key] : [],
    )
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

  const meals = draft?.meals ?? EMPTY_MEALS
  const previewMeals = useDebouncedValue(meals, PORTIONS_PREVIEW_DELAY_IN_MS)
  const hasPlannableFoods = previewMeals.some(meal => meal.foods.length > 0)
  const portionsPreview = useDietPortionsPreview(
    buildDietPortionsInput({ meals: previewMeals, unitSystem }),
    hasPlannableFoods && preference.isSuccess,
  )
  const portionPlan = portionsPreview.data

  useEffect(() => {
    if (!portionPlan) return

    setDraft(currentDraft => {
      if (!currentDraft) return currentDraft

      const plannedMeals = applyPlannedAmounts(currentDraft.meals, portionPlan)

      return plannedMeals
        ? { ...currentDraft, meals: plannedMeals }
        : currentDraft
    })
  }, [portionPlan])

  const updateMeals = (update: (currentMeals: DraftMeal[]) => DraftMeal[]) =>
    setDraft(currentDraft =>
      currentDraft
        ? { ...currentDraft, meals: update(currentDraft.meals) }
        : currentDraft,
    )

  const updateMeal = (mealKey: string, patch: Partial<DraftMeal>) =>
    updateMeals(currentMeals =>
      currentMeals.map(meal =>
        meal.key === mealKey ? { ...meal, ...patch } : meal,
      ),
    )

  const updateRecipe = (
    mealKey: string,
    recipeKey: string,
    patch: Partial<DraftMealRecipe>,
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

  const expandMeal = (mealKey: string) => setExpandedMealKeys([mealKey])

  const toggleMeal = (mealKey: string) =>
    setExpandedMealKeys(keys => (keys.includes(mealKey) ? [] : [mealKey]))

  const saveName = () => {
    if (renamingName === null) return

    setDraft(currentDraft =>
      currentDraft
        ? { ...currentDraft, name: renamingName.trim() }
        : currentDraft,
    )
    setRenamingName(null)
  }

  const addMealFromOption = (option: MealTypeOption) => {
    const mealKey = createKey("meal")

    updateMeals(currentMeals =>
      sortByTime([...currentMeals, toMealDraft(mealKey, option)]),
    )
    expandMeal(mealKey)
  }

  const removeFood = (meal: DraftMeal, food: DraftMealPlannedFood) => {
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

  const addFoodToTarget = ({
    food,
    grams,
    isAmountAutomatic,
  }: FoodSelection) => {
    const target = foodPickerTarget
    const meal = meals.find(currentMeal => currentMeal.key === target?.mealKey)

    if (!target || !meal) {
      setFoodPickerTarget(null)
      return
    }

    const foodDraft: DraftMealFood = {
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

    updateMeal(meal.key, {
      foods: [
        ...meal.foods,
        {
          ...foodDraft,
          grams: isAmountAutomatic ? 0 : grams,
          isAmountAutomatic,
        },
      ],
    })
    setFoodPickerTarget(null)
  }

  const addSuggestedFood = (meal: DraftMeal, foodId: string, name: string) => {
    if (meal.foods.some(currentFood => currentFood.foodId === foodId)) return

    updateMeal(meal.key, {
      foods: [
        ...meal.foods,
        {
          foodId,
          name,
          grams: 0,
          caloriesPer100g: 0,
          isAmountAutomatic: true,
        },
      ],
    })
  }

  const toggleFoodLock = (meal: DraftMeal, food: DraftMealPlannedFood) => {
    if (food.isAmountAutomatic && food.grams <= 0) return

    updateMeal(meal.key, {
      foods: meal.foods.map(currentFood =>
        currentFood.foodId === food.foodId
          ? { ...currentFood, isAmountAutomatic: !food.isAmountAutomatic }
          : currentFood,
      ),
    })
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
    (total, meal) => total + calculateDraftMealCalories(meal),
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

    const remainingMacros = portionPlan
      ? describeRemainingDayMacros({
          dailyTarget: portionPlan.dailyTarget,
          totals: portionPlan.totals,
        })
      : null

    return {
      status: "under",
      label: remainingMacros
        ? DIET_EDITOR_COPY.describeRemainingWithMacros(
            formatNumber(gap.difference),
            remainingMacros,
          )
        : DIET_EDITOR_COPY.describeRemaining(formatNumber(gap.difference)),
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
    isNew,
    renameButton: {
      label: draft?.name || DIET_EDITOR_COPY.rename.untitled,
      accessibilityLabel: DIET_EDITOR_COPY.rename.describeButton(
        draft?.name ?? "",
      ),
      onPress: () => setRenamingName(draft?.name ?? ""),
    },
    renameSheet: {
      isVisible: renamingName !== null,
      name: renamingName ?? "",
      onChangeName: setRenamingName,
      onSave: saveName,
      onClose: () => setRenamingName(null),
    },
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
    unrecognizedLabelsWarning: portionPlan?.unrecognizedLabels.length
      ? DIET_EDITOR_COPY.describeUnrecognizedLabels(
          portionPlan.unrecognizedLabels.join(", "),
        )
      : undefined,
    automaticHint: meals.some(meal =>
      meal.foods.some(food => food.isAmountAutomatic),
    )
      ? DIET_EDITOR_COPY.automaticHint
      : undefined,
    meals: meals.map(meal => {
      const plannedMeal = findPlannedMeal(portionPlan, meal)
      const hasItems = meal.foods.length > 0 || meal.recipes.length > 0
      const isPlanned = hasItems && plannedMeal !== undefined
      const suggestions =
        isPlanned && plannedMeal.fit.status !== "ON_TARGET"
          ? plannedMeal.suggestions
              .filter(
                suggestion =>
                  !meal.foods.some(food => food.foodId === suggestion.food.id),
              )
              .slice(0, VISIBLE_SUGGESTIONS)
          : []

      return {
        key: meal.key,
        fit: isPlanned ? describeMealStatus(plannedMeal) : undefined,
        macros: isPlanned ? buildMealMacros(plannedMeal) : [],
        guidance: isPlanned
          ? describeMealGuidance({
              plannedMeal,
              hasSuggestions: suggestions.length > 0,
            })
          : null,
        name: meal.name,
        time: meal.time,
        icon: pickMealIcon(parseClockToSeconds(meal.time)),
        kcalLabel: DIET_EDITOR_COPY.describeKcal(
          formatNumber(calculateDraftMealCalories(meal)),
        ),
        isExpanded: expandedMealKeys.includes(meal.key),
        error: errors[`${meal.key}.time`] ?? errors[`${meal.key}.foods`],
        onToggle: () => toggleMeal(meal.key),
        onOpenSettings: () =>
          setMealSettings({ mealKey: meal.key, time: meal.time }),
        foods: meal.foods.map(food => {
          const plannedFood = plannedMeal?.foods.find(
            item => item.food.id === food.foodId,
          )
          const isCalculating = food.isAmountAutomatic && food.grams <= 0
          const amountLabel = food.isAmountAutomatic
            ? formatHouseholdMeasure({
                measure: plannedFood?.householdMeasure ?? null,
                amount: fromGrams(food.grams, unitSystem),
                unitSystem,
              })
            : `${formatFoodAmount(fromGrams(food.grams, unitSystem), unitSystem)} · ${DIET_EDITOR_COPY.fixedAmount}`

          return {
            key: food.foodId,
            name: food.name,
            amountLabel: isCalculating
              ? DIET_EDITOR_COPY.calculating
              : amountLabel,
            isAmountAutomatic: food.isAmountAutomatic,
            conflictLabel: plannedFood?.conflictingTags.length
              ? DIET_EDITOR_COPY.describeConflict
              : undefined,
            kcalLabel: isCalculating
              ? ""
              : formatNumber(calculateDraftFoodCalories(food)),
            onToggleLock: isCalculating
              ? undefined
              : () => toggleFoodLock(meal, food),
            onRemove: () => removeFood(meal, food),
          }
        }),
        suggestions: suggestions.map(suggestion => ({
          key: suggestion.food.id,
          name: suggestion.food.name,
          description: [
            formatHouseholdMeasure({
              measure: suggestion.householdMeasure,
              amount: suggestion.amount,
              unitSystem,
            }),
            DIET_EDITOR_COPY.suggestionReasons[suggestion.reason],
            ...(suggestion.isFromHistory ? [DIET_EDITOR_COPY.fromHistory] : []),
          ].join(" · "),
          outcome:
            suggestion.resultingStatus === "OFF_TARGET"
              ? undefined
              : DIET_EDITOR_COPY.suggestionOutcomes[suggestion.resultingStatus],
          onAdd: () =>
            addSuggestedFood(meal, suggestion.food.id, suggestion.food.name),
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
      }
    }),
    onAddMeal: () => setIsAddMealOpen(true),
    isSubmitting: createDiet.isPending || updateDiet.isPending,
    onSubmit: submit,
    foodSheet: {
      isVisible: foodPickerTarget !== null,
      onClose: () => setFoodPickerTarget(null),
      confirmLabel: foodPickerTarget?.recipeKey
        ? DIET_EDITOR_COPY.addToRecipe
        : DIET_EDITOR_COPY.addToMeal,
      canUseAutomaticAmount: !foodPickerTarget?.recipeKey,
      onConfirm: addFoodToTarget,
    },
    addMealSheet: {
      isVisible: isAddMealOpen,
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
      isVisible: isCreateMealOpen,
      options: mealTypeOptions,
      onClose: () => setIsCreateMealOpen(false),
      onCreate: (input: Parameters<typeof addCustomMealType>[0]) => {
        const createdMealType = addCustomMealType(input)

        setIsCreateMealOpen(false)
        addMealFromOption({ ...createdMealType, isCustom: true })
      },
    },
    mealSettingsSheet: {
      isVisible: mealSettings !== null,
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
      isVisible: isDiscardOpen,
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
