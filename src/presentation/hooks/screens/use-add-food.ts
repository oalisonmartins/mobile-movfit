import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { IS_BARCODE_LOOKUP_ENABLED } from "@/constants/features"
import type { DietMealFood, Food } from "@/domain/types/diet"
import { toast } from "@/infrastructure/lib/toast"
import { ADD_FOOD_COPY } from "@/presentation/copies/screens/add-food"
import { useFoodSearch } from "@/presentation/hooks/data/food/use-food-search"
import { useCreateNutritionEntries } from "@/presentation/hooks/data/nutrition/use-create-nutrition-entries"
import { useCreateNutritionEntry } from "@/presentation/hooks/data/nutrition/use-create-nutrition-entry"
import { useDebouncedValue } from "@/presentation/hooks/use-debounced-value"
import { useLoggingMeal } from "@/presentation/hooks/use-logging-meal"
import {
  toLogErrorMessage,
  useProductSheet,
} from "@/presentation/hooks/use-product-sheet"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import { scaleMacros } from "@/utils/foods/scale-macros"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"

const MACRO_FRACTION_DIGITS = 1

type SearchParams = {
  mealId?: string
  date?: string
}

const celebrate = (message: string) => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
  toast.success(message)
}

const useAddFood = () => {
  const params = useLocalSearchParams<SearchParams>()
  const { unitSystem } = useUnitSystem()
  const loggingMeal = useLoggingMeal({
    date: params.date,
    mealId: params.mealId,
  })
  const { meals, selectedMeal, dietId } = loggingMeal
  const recentFoods = useRecentFoods(({ state }) => state.items)
  const createEntry = useCreateNutritionEntry()
  const createEntries = useCreateNutritionEntries()
  const productSheet = useProductSheet({
    loggingMeal,
    icon: "utensils",
    onAdded: router.back,
  })

  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useFoodSearch(debouncedTerm)

  const quickAdd = async (food: Food) => {
    try {
      await productSheet.addFood(
        food,
        toGrams(productSheet.getDefaultAmount(food), unitSystem),
      )
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  const logPlannedFood = async (food: DietMealFood) => {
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

  const logAllPlannedFoods = async () => {
    if (!selectedMeal) return

    try {
      const consumedAt = loggingMeal.getConsumedAt()

      await createEntries.mutateAsync(
        selectedMeal.foods.map(food => ({
          foodId: food.foodId,
          amountConsumed: food.amount,
          consumedAt,
          mealId: selectedMeal.id,
          dietId,
        })),
      )
      celebrate(ADD_FOOD_COPY.describeLoggedMeal(selectedMeal.name))
      router.back()
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  const toFoodRow = (food: Food, grams: number) => {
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
        onPress: () => quickAdd(food),
      },
      onPress: () => productSheet.open(food),
    }
  }

  const isSearching = debouncedTerm !== ""
  const results = search.data ?? []

  return {
    onClose: router.back,
    mealSelector:
      meals.length > 0
        ? {
            options: meals.map(meal => ({ id: meal.id, label: meal.name })),
            selectedId: selectedMeal?.id,
            onChange: loggingMeal.selectMeal,
          }
        : null,
    search: {
      value: term,
      onChangeText: setTerm,
    },
    onScan: IS_BARCODE_LOOKUP_ENABLED
      ? () =>
          router.push({
            pathname: "/diet/scanner",
            params: selectedMeal
              ? {
                  date: loggingMeal.date,
                  mealId: selectedMeal.id,
                  origin: "add-food",
                }
              : { date: loggingMeal.date, origin: "add-food" },
          })
      : undefined,
    isSearching,
    isSearchFetching: search.isFetching,
    searchError: search.error,
    resultsTitle: isSearching
      ? ADD_FOOD_COPY.describeResults(debouncedTerm)
      : ADD_FOOD_COPY.suggestions,
    results: results.map(food =>
      toFoodRow(food, toGrams(productSheet.getDefaultAmount(food), unitSystem)),
    ),
    hasNoResults: !search.isPending && results.length === 0,
    plannedFoods:
      selectedMeal && selectedMeal.foods.length > 0 && !isSearching
        ? {
            title: ADD_FOOD_COPY.describePlanTitle(selectedMeal.name),
            action: {
              label: ADD_FOOD_COPY.logAll,
              onPress: logAllPlannedFoods,
            },
            foods: selectedMeal.foods.map((food, foodIndex) => ({
              id: `${food.foodId}-${foodIndex}`,
              name: food.name,
              meta: ADD_FOOD_COPY.describePlannedMeta(
                formatFoodAmount(food.amount, unitSystem),
                formatNumber(food.calories),
              ),
              action: {
                tone: "outline" as const,
                accessibilityLabel: ADD_FOOD_COPY.describeLogPlanned(food.name),
                isDisabled: createEntry.isPending || createEntries.isPending,
                onPress: () => logPlannedFood(food),
              },
            })),
          }
        : null,
    recentFoods: isSearching
      ? []
      : recentFoods.map(recent => toFoodRow(recent.food, recent.grams)),
    productSheet: productSheet.sheet,
  }
}

export type AddFoodState = ReturnType<typeof useAddFood>

export default useAddFood
