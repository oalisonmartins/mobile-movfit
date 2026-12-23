import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useRef, useState } from "react"
import {
  buildDietInput,
  buildDietPortionsInput,
  calculateDraftFoodCalories,
  calculateDraftMealCalories,
  createMealDraftsFromDiet,
  findPlannedMeal,
  getCalorieGap,
  getSuggestedMealTypeIds,
  validateDietDraft,
} from "@/application/adapters/diet"
import { pickProgress } from "@/application/adapters/nutrition"
import { fromGrams, toGrams } from "@/application/adapters/units"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useCreateDiet } from "@/application/hooks/data/diet/use-create-diet"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDiet } from "@/application/hooks/data/diet/use-get-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetDietPortionsPreview } from "@/application/hooks/data/diet/use-get-diet-portions-preview"
import { useGetDietPreference } from "@/application/hooks/data/diet/use-get-diet-preference"
import { useUpdateDiet } from "@/application/hooks/data/diet/use-update-diet"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { refetchEnabledQueries } from "@/application/lib/query/refetch-enabled-queries"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { buildMealMacros } from "@/presentation/helpers/diets/build-meal-macros"
import { describeMealGuidance } from "@/presentation/helpers/diets/describe-meal-guidance"
import { describeMealStatus } from "@/presentation/helpers/diets/describe-meal-status"
import { describeRemainingDayMacros } from "@/presentation/helpers/diets/describe-remaining-day-macros"
import { formatHouseholdMeasure } from "@/presentation/helpers/diets/format-household-measure"
import { pickMealIcon } from "@/presentation/helpers/meals/pick-meal-icon"
import { useMealTypeOptions } from "@/presentation/hooks/use-meal-type-options"
import { useCustomMealType } from "@/presentation/stores/custom-meal-type"
import type {
  DietPortionPlan,
  DraftMeal,
  DraftMealFood,
  DraftMealPlannedFood,
  DraftMealRecipe,
  MealTypeOption,
} from "@/shared/contracts/diet"
import { FoodSelection, PlannedStatus } from "@/shared/contracts/diet"
import { isValidClock } from "@/shared/helpers/dates/is-valid-clock"
import { parseClockToSeconds } from "@/shared/helpers/dates/parse-clock-to-seconds"
import { maskClock } from "@/shared/helpers/masks/mask-clock"
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"
import { toast } from "@/shared/lib/toast"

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

function applyPlannedAmounts(meals: DraftMeal[], plan: DietPortionPlan) {
  let hasChanged = false

  const plannedMeals = meals.map(meal => {
    const plannedMeal = findPlannedMeal(plan, meal)

    if (!plannedMeal) {
      return meal
    }

    const foods = meal.foods.map(food => {
      if (!food.isAmountAutomatic) {
        return food
      }

      const plannedFood = plannedMeal.foods.find(item => {
        return item.food.id === food.foodId
      })

      if (!plannedFood) {
        return food
      }

      const grams = toGrams(plannedFood.amount, plan.unitSystem)
      const caloriesPer100g =
        food.caloriesPer100g > 0 || grams <= 0
          ? food.caloriesPer100g
          : (plannedFood.nutrients.calories * GRAMS_REFERENCE) / grams

      if (grams === food.grams && caloriesPer100g === food.caloriesPer100g) {
        return food
      }

      hasChanged = true

      return { ...food, grams, caloriesPer100g }
    })

    return { ...meal, foods }
  })

  return hasChanged ? plannedMeals : null
}

function sortByTime(meals: DraftMeal[]) {
  return [...meals].sort((first, second) => {
    return first.time.localeCompare(second.time)
  })
}

function toMealDraft(key: string, option: MealTypeOption): DraftMeal {
  return {
    key,
    typeId: option.id,
    name: option.name,
    time: option.defaultTime,
    foods: [],
    recipes: [],
  }
}

export function useDietEditor(mode: DietEditorMode) {
  const isNew = mode === "new"
  const { dietId: requestedDietId } = useLocalSearchParams<{
    dietId?: string
  }>()
  const { unitSystem } = useUnitSystem()
  const preference = useGetDietPreference()
  const activeDiet = useGetActiveDiet()
  const requestedDiet = useGetDiet(requestedDietId ?? "")
  const editedDiet = requestedDietId ? requestedDiet : activeDiet
  const editedDietId = isNew ? "" : (editedDiet.data?.id ?? "")
  const dietMeals = useGetDietMeals(editedDietId)
  const progress = useGetNutritionProgress(toApiDate(nowInTimezone()))
  const mealTypeOptions = useMealTypeOptions()
  const addCustomMealType = useCustomMealType(({ actions }) => {
    return actions.create
  })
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

  function createKey(prefix: string) {
    keySequence.current += 1

    return `${prefix}-${keySequence.current}`
  }

  const isReady = isNew
    ? preference.isSuccess
    : editedDiet.isSuccess && dietMeals.isSuccess

  useEffect(() => {
    if (!isReady || draft) {
      return
    }

    const initialDraft: Draft = isNew
      ? {
          name: "",
          meals: sortByTime(
            mealTypeOptions
              .filter(option => {
                return getSuggestedMealTypeIds({
                  mealsPerDay: preference.data?.mealsPerDay ?? 0,
                  options: mealTypeOptions,
                }).includes(option.id)
              })
              .map(option => {
                return toMealDraft(`meal-${option.id}`, option)
              }),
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
  const hasPlannableFoods = previewMeals.some(meal => {
    return meal.foods.length > 0
  })
  const portionsPreview = useGetDietPortionsPreview(
    buildDietPortionsInput({ meals: previewMeals, unitSystem }),
    hasPlannableFoods && preference.isSuccess,
  )
  const portionPlan = portionsPreview.data

  useEffect(() => {
    if (!portionPlan) {
      return
    }

    setDraft(currentDraft => {
      if (!currentDraft) {
        return currentDraft
      }

      const plannedMeals = applyPlannedAmounts(currentDraft.meals, portionPlan)

      return plannedMeals
        ? { ...currentDraft, meals: plannedMeals }
        : currentDraft
    })
  }, [portionPlan])

  function updateMeals(update: (currentMeals: DraftMeal[]) => DraftMeal[]) {
    setDraft(currentDraft => {
      return currentDraft
        ? { ...currentDraft, meals: update(currentDraft.meals) }
        : currentDraft
    })
  }

  function updateMeal(mealKey: string, patch: Partial<DraftMeal>) {
    updateMeals(currentMeals => {
      return currentMeals.map(meal => {
        return meal.key === mealKey ? { ...meal, ...patch } : meal
      })
    })
  }

  function updateRecipe(
    mealKey: string,
    recipeKey: string,
    patch: Partial<DraftMealRecipe>,
  ) {
    updateMeals(currentMeals => {
      return currentMeals.map(meal => {
        return meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.map(recipe => {
                return recipe.key === recipeKey
                  ? { ...recipe, ...patch }
                  : recipe
              }),
            }
          : meal
      })
    })
  }

  function expandMeal(mealKey: string) {
    setExpandedMealKeys([mealKey])
  }

  function toggleMeal(mealKey: string) {
    setExpandedMealKeys(keys => {
      return keys.includes(mealKey) ? [] : [mealKey]
    })
  }

  function saveName() {
    if (renamingName === null) {
      return
    }

    setDraft(currentDraft => {
      return currentDraft
        ? { ...currentDraft, name: renamingName.trim() }
        : currentDraft
    })
    setRenamingName(null)
  }

  function addMealFromOption(option: MealTypeOption) {
    const mealKey = createKey("meal")

    updateMeals(currentMeals => {
      return sortByTime([...currentMeals, toMealDraft(mealKey, option)])
    })
    expandMeal(mealKey)
  }

  function removeFood(meal: DraftMeal, food: DraftMealPlannedFood) {
    const foodIndex = meal.foods.findIndex(currentFood => {
      return currentFood.foodId === food.foodId
    })

    updateMeal(meal.key, {
      foods: meal.foods.filter(currentFood => {
        return currentFood.foodId !== food.foodId
      }),
    })
    toast.removed(DIET_EDITOR_COPY.describeRemovedFood(food.name), {
      label: DIET_EDITOR_COPY.undo,
      onClick: () => {
        updateMeals(currentMeals => {
          return currentMeals.map(currentMeal => {
            if (currentMeal.key !== meal.key) {
              return currentMeal
            }
            if (
              currentMeal.foods.some(item => {
                return item.foodId === food.foodId
              })
            ) {
              return currentMeal
            }

            const foods = [...currentMeal.foods]
            foods.splice(foodIndex, 0, food)

            return { ...currentMeal, foods }
          })
        })
      },
    })
  }

  function addRecipe(mealKey: string) {
    updateMeals(currentMeals => {
      return currentMeals.map(meal => {
        return meal.key === mealKey
          ? {
              ...meal,
              recipes: [
                ...meal.recipes,
                { key: createKey("recipe"), name: "", ingredients: [] },
              ],
            }
          : meal
      })
    })
    expandMeal(mealKey)
  }

  function removeRecipe(mealKey: string, recipeKey: string) {
    updateMeals(currentMeals => {
      return currentMeals.map(meal => {
        return meal.key === mealKey
          ? {
              ...meal,
              recipes: meal.recipes.filter(recipe => {
                return recipe.key !== recipeKey
              }),
            }
          : meal
      })
    })
  }

  function addFoodToTarget({ food, grams, isAmountAutomatic }: FoodSelection) {
    const target = foodPickerTarget
    const meal = meals.find(currentMeal => {
      return currentMeal.key === target?.mealKey
    })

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
      const recipe = meal.recipes.find(currentRecipe => {
        return currentRecipe.key === target.recipeKey
      })

      if (
        recipe?.ingredients.some(ingredient => {
          return ingredient.foodId === food.id
        })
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

    if (
      meal.foods.some(currentFood => {
        return currentFood.foodId === food.id
      })
    ) {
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

  function addSuggestedFood(meal: DraftMeal, foodId: string, name: string) {
    if (
      meal.foods.some(currentFood => {
        return currentFood.foodId === foodId
      })
    ) {
      return
    }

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

  function toggleFoodLock(meal: DraftMeal, food: DraftMealPlannedFood) {
    if (food.isAmountAutomatic && food.grams <= 0) {
      return
    }

    updateMeal(meal.key, {
      foods: meal.foods.map(currentFood => {
        return currentFood.foodId === food.foodId
          ? { ...currentFood, isAmountAutomatic: !food.isAmountAutomatic }
          : currentFood
      }),
    })
  }

  function saveMealSettings() {
    if (!mealSettings) {
      return
    }

    const { mealKey, time } = mealSettings
    const isDuplicated = meals.some(meal => {
      return meal.key !== mealKey && meal.time === time
    })

    if (!isValidClock(time) || isDuplicated) {
      setMealSettings({
        ...mealSettings,
        error: isDuplicated
          ? DIET_EDITOR_COPY.mealSettings.duplicatedTime
          : DIET_EDITOR_COPY.mealSettings.invalidTime,
      })
      return
    }

    updateMeals(currentMeals => {
      return sortByTime(
        currentMeals.map(meal => {
          return meal.key === mealKey ? { ...meal, time } : meal
        }),
      )
    })
    setMealSettings(null)
  }

  function removeMeal() {
    if (!mealSettings) {
      return
    }

    updateMeals(currentMeals => {
      return currentMeals.filter(meal => {
        return meal.key !== mealSettings.mealKey
      })
    })
    setMealSettings(null)
  }

  function submit() {
    if (!draft) {
      return
    }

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
      onError: (error: Error) => {
        return toast.error(error.message)
      },
    }

    if (isNew) {
      createDiet.mutate(input, callbacks)
      return
    }

    updateDiet.mutate({ dietId: editedDietId, diet: input }, callbacks)
  }

  const isDirty =
    draft !== null && JSON.stringify(draft) !== initialDraftRef.current

  function cancel() {
    if (isDirty) {
      setIsDiscardOpen(true)
      return
    }

    router.back()
  }

  const plannedCalories = meals.reduce((total, meal) => {
    return total + calculateDraftMealCalories(meal)
  }, 0)
  const targetCalories = pickProgress(progress.data, "calories")?.target ?? 0
  const gap = getCalorieGap(plannedCalories, targetCalories)

  function describePlannedStatus(): {
    status: PlannedStatus
    label: string
  } {
    if (targetCalories <= 0) {
      return { status: "noTarget", label: DIET_EDITOR_COPY.noTarget }
    }
    if (gap.direction === "within") {
      return { status: "onTarget", label: DIET_EDITOR_COPY.onTarget }
    }
    if (gap.direction === "above") {
      return {
        status: "over",
        label: DIET_EDITOR_COPY.describeExceeded(formatNumber(gap.difference)),
      }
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
  const usedTypeIds = meals.map(meal => {
    return meal.typeId
  })
  const settingsMeal = meals.find(meal => {
    return meal.key === mealSettings?.mealKey
  })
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
    refresh: () => {
      return refetchEnabledQueries([preference, editedDiet, dietMeals])
    },
    onCancel: cancel,
    isNew,
    renameButton: {
      label: draft?.name || DIET_EDITOR_COPY.rename.untitled,
      accessibilityLabel: DIET_EDITOR_COPY.rename.describeButton(
        draft?.name ?? "",
      ),
      onPress: () => {
        setRenamingName(draft?.name ?? "")
      },
    },
    renameSheet: {
      isVisible: renamingName !== null,
      name: renamingName ?? "",
      onChangeName: setRenamingName,
      onSave: saveName,
      onClose: () => {
        setRenamingName(null)
      },
    },
    name: {
      value: draft?.name ?? "",
      onChangeText: (name: string) => {
        setDraft(currentDraft => {
          return currentDraft ? { ...currentDraft, name } : currentDraft
        })
      },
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
    automaticHint: meals.some(meal => {
      return meal.foods.some(food => {
        return food.isAmountAutomatic
      })
    })
      ? DIET_EDITOR_COPY.automaticHint
      : undefined,
    meals: meals.map(meal => {
      const plannedMeal = findPlannedMeal(portionPlan, meal)
      const hasItems = meal.foods.length > 0 || meal.recipes.length > 0
      const isPlanned = hasItems && plannedMeal !== undefined
      const suggestions =
        isPlanned && plannedMeal.fit.status !== "ON_TARGET"
          ? plannedMeal.suggestions
              .filter(suggestion => {
                return !meal.foods.some(food => {
                  return food.foodId === suggestion.food.id
                })
              })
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
        onToggle: () => {
          toggleMeal(meal.key)
        },
        onOpenSettings: () => {
          setMealSettings({ mealKey: meal.key, time: meal.time })
        },
        foods: meal.foods.map(food => {
          const plannedFood = plannedMeal?.foods.find(item => {
            return item.food.id === food.foodId
          })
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
              : () => {
                  toggleFoodLock(meal, food)
                },
            onRemove: () => {
              removeFood(meal, food)
            },
          }
        }),
        suggestions: suggestions.map(suggestion => {
          return {
            key: suggestion.food.id,
            name: suggestion.food.name,
            description: [
              formatHouseholdMeasure({
                measure: suggestion.householdMeasure,
                amount: suggestion.amount,
                unitSystem,
              }),
              DIET_EDITOR_COPY.suggestionReasons[suggestion.reason],
              ...(suggestion.isFromHistory
                ? [DIET_EDITOR_COPY.fromHistory]
                : []),
            ].join(" · "),
            outcome:
              suggestion.resultingStatus === "OFF_TARGET"
                ? undefined
                : DIET_EDITOR_COPY.suggestionOutcomes[
                    suggestion.resultingStatus
                  ],
            onAdd: () => {
              addSuggestedFood(meal, suggestion.food.id, suggestion.food.name)
            },
          }
        }),
        onReorderFoods: (from: number, to: number) => {
          const foods = [...meal.foods]
          const [movedFood] = foods.splice(from, 1)

          if (!movedFood) {
            return
          }

          foods.splice(to, 0, movedFood)
          updateMeal(meal.key, { foods })
        },
        recipes: meal.recipes.map(recipe => {
          return {
            key: recipe.key,
            recipe,
            nameError: errors[`${recipe.key}.name`],
            ingredientsError: errors[`${recipe.key}.ingredients`],
            onChangeName: (recipeName: string) => {
              updateRecipe(meal.key, recipe.key, { name: recipeName })
            },
            onRemove: () => {
              removeRecipe(meal.key, recipe.key)
            },
            onAddIngredient: () => {
              setFoodPickerTarget({
                mealKey: meal.key,
                recipeKey: recipe.key,
              })
            },
            onRemoveIngredient: (foodId: string) => {
              updateRecipe(meal.key, recipe.key, {
                ingredients: recipe.ingredients.filter(ingredient => {
                  return ingredient.foodId !== foodId
                }),
              })
            },
          }
        }),
        actions: {
          mealName: meal.name,
          hasItems: meal.foods.length > 0 || meal.recipes.length > 0,
          onAddFood: () => {
            setFoodPickerTarget({ mealKey: meal.key })
          },
          onAddRecipe: () => {
            addRecipe(meal.key)
          },
        },
      }
    }),
    onAddMeal: () => {
      setIsAddMealOpen(true)
    },
    isSubmitting: createDiet.isPending || updateDiet.isPending,
    onSubmit: submit,
    foodSheet: {
      isVisible: foodPickerTarget !== null,
      onClose: () => {
        setFoodPickerTarget(null)
      },
      confirmLabel: foodPickerTarget?.recipeKey
        ? DIET_EDITOR_COPY.addToRecipe
        : DIET_EDITOR_COPY.addToMeal,
      canUseAutomaticAmount: !foodPickerTarget?.recipeKey,
      onConfirm: addFoodToTarget,
    },
    addMealSheet: {
      isVisible: isAddMealOpen,
      options: mealTypeOptions
        .filter(option => {
          return !usedTypeIds.includes(option.id)
        })
        .sort((first, second) => {
          return first.defaultTime.localeCompare(second.defaultTime)
        })
        .map(option => {
          return {
            id: option.id,
            name: option.name,
            time: option.defaultTime,
          }
        }),
      onSelect: (optionId: string) => {
        const option = mealTypeOptions.find(item => {
          return item.id === optionId
        })

        setIsAddMealOpen(false)
        if (option) {
          addMealFromOption(option)
        }
      },
      onCreate: () => {
        setIsCreateMealRequested(true)
        setIsAddMealOpen(false)
      },
      onClose: () => {
        setIsAddMealOpen(false)
      },
      onDismiss: () => {
        if (!isCreateMealRequested) {
          return
        }

        setIsCreateMealRequested(false)
        setIsCreateMealOpen(true)
      },
    },
    createMealSheet: {
      isVisible: isCreateMealOpen,
      options: mealTypeOptions,
      onClose: () => {
        setIsCreateMealOpen(false)
      },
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
      onChangeTime: (time: string) => {
        setMealSettings(current => {
          return current
            ? { ...current, time: maskClock(time), error: undefined }
            : current
        })
      },
      onSave: saveMealSettings,
      onRemove: removeMeal,
      onClose: () => {
        setMealSettings(null)
      },
    },
    discardSheet: {
      isVisible: isDiscardOpen,
      onClose: () => {
        setIsDiscardOpen(false)
      },
      onConfirm: () => {
        setIsDiscardOpen(false)
        router.back()
      },
    },
  }
}

export type UseDietEditorReturn = ReturnType<typeof useDietEditor>
