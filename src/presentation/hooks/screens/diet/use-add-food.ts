import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { scaleMacros } from "@/application/adapters/diet"
import { fromGrams, toGrams } from "@/application/adapters/units"
import { IS_BARCODE_LOOKUP_ENABLED } from "@/application/constants/features"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useGetFoodSearch } from "@/application/hooks/data/food/use-get-food-search"
import { useCreateNutritionEntries } from "@/application/hooks/data/nutrition/use-create-nutrition-entries"
import { useCreateNutritionEntry } from "@/application/hooks/data/nutrition/use-create-nutrition-entry"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { LOG_ENTRIES_COPY } from "@/presentation/copies/nutrition/log-entries"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"
import { useLoggingMeal } from "@/presentation/hooks/use-logging-meal"
import {
  toLogErrorMessage,
  useProductSheet,
} from "@/presentation/hooks/use-product-sheet"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import type { DietMealFood, Food } from "@/shared/contracts/diet"
import { useDebouncedValue } from "@/shared/hooks/use-debounced-value"
import { toast } from "@/shared/lib/toast"

const MACRO_FRACTION_DIGITS = 1

type SearchParams = {
  mealId?: string
  date?: string
}

function celebrate(message: string) {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
  toast.success(message)
}

export function useAddFood() {
  const params = useLocalSearchParams<SearchParams>()
  const { unitSystem } = useUnitSystem()
  const loggingMeal = useLoggingMeal({
    date: params.date,
    mealId: params.mealId,
  })
  const { meals, selectedMeal, dietId } = loggingMeal
  const recentFoods = useRecentFoods(({ state }) => {
    return state.items
  })
  const createEntry = useCreateNutritionEntry()
  const createEntries = useCreateNutritionEntries(
    LOG_ENTRIES_COPY.describePartialLog,
  )
  const productSheet = useProductSheet({
    loggingMeal,
    icon: "utensils",
    onAdded: router.back,
  })

  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useGetFoodSearch(debouncedTerm)

  async function quickAdd(food: Food) {
    try {
      await productSheet.addFood(
        food,
        toGrams(productSheet.getDefaultAmount(food), unitSystem),
      )
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  async function logPlannedFood(food: DietMealFood) {
    try {
      await createEntry.mutateAsync({
        foodId: food.foodId,
        amountConsumed: food.amount,
        consumedAt: loggingMeal.getConsumedAt(),
        mealId: selectedMeal?.id,
        dietId,
      })
      celebrate(ADD_FOOD_COPY.describeLoggedFood(food.name))
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  async function logAllPlannedFoods() {
    if (!selectedMeal) {
      return
    }

    try {
      const consumedAt = loggingMeal.getConsumedAt()

      await createEntries.mutateAsync(
        selectedMeal.foods.map(food => {
          return {
            foodId: food.foodId,
            amountConsumed: food.amount,
            consumedAt,
            mealId: selectedMeal.id,
            dietId,
          }
        }),
      )
      celebrate(ADD_FOOD_COPY.describeLoggedMeal(selectedMeal.name))
      router.back()
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  function toFoodRow(food: Food, grams: number) {
    const macros = scaleMacros(food, grams)
    const amount = formatFoodAmount(fromGrams(grams, unitSystem), unitSystem)

    return {
      id: food.id,
      name: food.name,
      meta: ADD_FOOD_COPY.describeFoodMeta(
        amount,
        formatNumber(macros.proteins, MACRO_FRACTION_DIGITS),
        formatNumber(macros.carbs, MACRO_FRACTION_DIGITS),
        formatNumber(macros.fats, MACRO_FRACTION_DIGITS),
      ),
      kcalLabel: formatNumber(macros.calories),
      action: {
        tone: "brand" as const,
        accessibilityLabel: ADD_FOOD_COPY.describeQuickAdd(food.name),
        isDisabled: productSheet.isAdding,
        onPress: () => {
          return quickAdd(food)
        },
      },
      onPress: () => {
        productSheet.open(food)
      },
    }
  }

  const isSearching = debouncedTerm !== ""
  const results = search.data ?? []

  return {
    onClose: router.back,
    mealSelector:
      meals.length > 0
        ? {
            options: meals.map(meal => {
              return { id: meal.id, label: meal.name }
            }),
            selectedId: selectedMeal?.id,
            onChange: loggingMeal.selectMeal,
          }
        : null,
    search: {
      value: term,
      onChangeText: setTerm,
    },
    onScan: IS_BARCODE_LOOKUP_ENABLED
      ? () => {
          router.push({
            pathname: "/diets/scanner",
            params: selectedMeal
              ? {
                  date: loggingMeal.date,
                  mealId: selectedMeal.id,
                  origin: "add-food",
                }
              : { date: loggingMeal.date, origin: "add-food" },
          })
        }
      : undefined,
    isSearching,
    isSearchFetching: search.isFetching,
    searchError: search.error,
    resultsTitle: isSearching
      ? ADD_FOOD_COPY.describeResults(debouncedTerm)
      : ADD_FOOD_COPY.suggestions,
    results: results.map(food => {
      return toFoodRow(
        food,
        toGrams(productSheet.getDefaultAmount(food), unitSystem),
      )
    }),
    hasNoResults: !search.isPending && results.length === 0,
    plannedFoods:
      selectedMeal && selectedMeal.foods.length > 0 && !isSearching
        ? {
            title: ADD_FOOD_COPY.describePlanTitle(selectedMeal.name),
            action: {
              label: ADD_FOOD_COPY.logAll,
              onPress: logAllPlannedFoods,
            },
            foods: selectedMeal.foods.map((food, foodIndex) => {
              return {
                id: `${food.foodId}-${foodIndex}`,
                name: food.name,
                meta: ADD_FOOD_COPY.describePlannedMeta(
                  formatFoodAmount(food.amount, unitSystem),
                  formatNumber(food.calories),
                ),
                action: {
                  tone: "outline" as const,
                  accessibilityLabel: ADD_FOOD_COPY.describeLogPlanned(
                    food.name,
                  ),
                  isDisabled: createEntry.isPending || createEntries.isPending,
                  onPress: () => {
                    return logPlannedFood(food)
                  },
                },
              }
            }),
          }
        : null,
    recentFoods: isSearching
      ? []
      : recentFoods.map(recent => {
          return toFoodRow(recent.food, recent.grams)
        }),
    productSheet: productSheet.sheet,
  }
}

export type UseAddFoodReturn = ReturnType<typeof useAddFood>
