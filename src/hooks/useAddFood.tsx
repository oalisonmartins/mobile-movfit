import * as Haptics from "expo-haptics"
import { router, useLocalSearchParams } from "expo-router"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import { toast } from "sonner-native"
import { FOOD_AMOUNT_INPUT } from "@/constants/food-amount"
import { FOOD_SOURCE_LABELS } from "@/constants/food-sources"
import { ADD_FOOD_COPY, PRODUCT_SHEET_COPY } from "@/copies/screens/add-food"
import { useCreateNutritionEntries } from "@/hooks/mutations/nutrition/use-create-nutrition-entries"
import { useCreateNutritionEntry } from "@/hooks/mutations/nutrition/use-create-nutrition-entry"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useFoodSearch } from "@/hooks/queries/food/use-food-search"
import { useNutritionEntries } from "@/hooks/queries/nutrition/use-nutrition-entries"
import { useDebouncedValue } from "@/hooks/use-debounced-value"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useRecentFoodsStore } from "@/stores/recent-foods"
import type { DietMealFood, Food } from "@/types/diet"
import { getSecondsSinceMidnight } from "@/utils/dates/get-seconds-since-midnight"
import { nowInTimezone } from "@/utils/dates/now-in-timezone"
import { toApiDate } from "@/utils/dates/to-api-date"
import { scaleMacros } from "@/utils/foods/scale-macros"
import { getMealStatuses } from "@/utils/meals/get-meal-statuses"
import { clamp } from "@/utils/numbers/clamp"
import { formatNumber } from "@/utils/numbers/format-number"
import { getConsumedAt } from "@/utils/nutrition/get-consumed-at"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"

const MACRO_FRACTION_DIGITS = 1

type SearchParams = {
  mealId?: string
  date?: string
}

const toErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : ADD_FOOD_COPY.logError

const useAddFood = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const params = useLocalSearchParams<SearchParams>()
  const now = nowInTimezone()
  const today = toApiDate(now)
  const date = params.date ?? today
  const isToday = date === today

  const { unitSystem } = useUnitSystem()
  const amountInput = FOOD_AMOUNT_INPUT[unitSystem]
  const diet = useActiveDiet()
  const dietMeals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(date)
  const recentFoods = useRecentFoodsStore(state => state.items)
  const addRecentFood = useRecentFoodsStore(state => state.add)
  const createEntry = useCreateNutritionEntry()
  const createEntries = useCreateNutritionEntries()

  const [term, setTerm] = useState("")
  const debouncedTerm = useDebouncedValue(term.trim())
  const search = useFoodSearch(debouncedTerm)
  const [chosenMealId, setChosenMealId] = useState(params.mealId)
  const [productFood, setProductFood] = useState<Food | null>(null)
  const [productAmount, setProductAmount] = useState<number>(
    amountInput.initial,
  )

  const meals = dietMeals.data ?? []
  const mealStatuses = getMealStatuses({
    meals,
    entries: entries.data ?? [],
    isToday,
    nowInSeconds: getSecondsSinceMidnight(now),
  })
  const suggestedMeal =
    meals.find(meal => mealStatuses.get(meal.id) === "current") ??
    meals.find(meal => mealStatuses.get(meal.id) === "next") ??
    meals[0]
  const selectedMeal =
    meals.find(meal => meal.id === chosenMealId) ?? suggestedMeal
  const dietId = diet.data?.id

  const consumedAt = () =>
    getConsumedAt({
      date,
      isToday,
      scheduledTimeInSeconds: selectedMeal?.scheduledTimeInSeconds,
    })

  const recentGramsByFoodId = new Map(
    recentFoods.map(recent => [recent.food.id, recent.grams]),
  )

  const getDefaultAmount = (food: Food) => {
    const recentGrams = recentGramsByFoodId.get(food.id)

    if (recentGrams === undefined) return amountInput.initial

    return clamp(
      Math.round(fromGrams(recentGrams, unitSystem)),
      amountInput.min,
      amountInput.max,
    )
  }

  const celebrate = (message: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    toast.success(message)
  }

  const addFood = async (food: Food, grams: number) => {
    await createEntry.mutateAsync({
      foodId: food.id,
      amountConsumed: fromGrams(grams, unitSystem),
      consumedAt: consumedAt(),
      mealId: selectedMeal?.id,
      dietId,
    })
    addRecentFood({ food, grams })
    celebrate(ADD_FOOD_COPY.describeAdded(food.name))
  }

  const quickAdd = async (food: Food) => {
    try {
      await addFood(food, toGrams(getDefaultAmount(food), unitSystem))
    } catch (error) {
      toast.error(toErrorMessage(error))
    }
  }

  const logPlannedFood = async (food: DietMealFood) => {
    try {
      await createEntry.mutateAsync({
        foodId: food.foodId,
        amountConsumed: food.amount,
        consumedAt: consumedAt(),
        mealId: selectedMeal?.id,
        dietId,
      })
      celebrate(ADD_FOOD_COPY.describeLoggedFood(food.name))
    } catch (error) {
      toast.error(toErrorMessage(error))
    }
  }

  const logAllPlannedFoods = async () => {
    if (!selectedMeal) return

    try {
      const mealConsumedAt = consumedAt()

      await createEntries.mutateAsync(
        selectedMeal.foods.map(food => ({
          foodId: food.foodId,
          amountConsumed: food.amount,
          consumedAt: mealConsumedAt,
          mealId: selectedMeal.id,
          dietId,
        })),
      )
      celebrate(ADD_FOOD_COPY.describeLoggedMeal(selectedMeal.name))
      router.back()
    } catch (error) {
      toast.error(toErrorMessage(error))
    }
  }

  const openProduct = (food: Food) => {
    setProductFood(food)
    setProductAmount(getDefaultAmount(food))
  }

  const closeProduct = () => setProductFood(null)

  const confirmProduct = async () => {
    if (!productFood) return

    try {
      await addFood(productFood, toGrams(productAmount, unitSystem))
      closeProduct()
      router.back()
    } catch (error) {
      toast.error(toErrorMessage(error))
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
        isDisabled: createEntry.isPending,
        onPress: () => quickAdd(food),
      },
      onPress: () => openProduct(food),
    }
  }

  const isSearching = debouncedTerm !== ""
  const results = search.data ?? []
  const productGrams = toGrams(productAmount, unitSystem)
  const productMacros = productFood
    ? scaleMacros(productFood, productGrams)
    : null
  const macroColors = colors.progress.macros

  return {
    onClose: router.back,
    mealSelector:
      meals.length > 0
        ? {
            options: meals.map(meal => ({ id: meal.id, label: meal.name })),
            selectedId: selectedMeal?.id,
            onChange: setChosenMealId,
          }
        : null,
    search: {
      value: term,
      onChangeText: setTerm,
    },
    isSearching,
    isSearchFetching: search.isFetching,
    searchError: search.error,
    resultsTitle: isSearching
      ? ADD_FOOD_COPY.describeResults(debouncedTerm)
      : ADD_FOOD_COPY.suggestions,
    results: results.map(food =>
      toFoodRow(food, toGrams(getDefaultAmount(food), unitSystem)),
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
    productSheet: {
      visible: productFood !== null,
      icon: "utensils" as const,
      title: productFood?.name ?? "",
      subtitle: productFood
        ? [productFood.brand, FOOD_SOURCE_LABELS[productFood.source]]
            .filter(Boolean)
            .join(" · ")
        : "",
      amountLabel: formatFoodAmount(productAmount, unitSystem),
      canDecrease: productAmount - amountInput.step >= amountInput.min,
      canIncrease: productAmount + amountInput.step <= amountInput.max,
      facts: productMacros
        ? [
            {
              key: "calories",
              value: formatNumber(productMacros.calories),
              label: PRODUCT_SHEET_COPY.calories,
              color: colors.text.primary,
            },
            {
              key: "proteins",
              value: formatNumber(
                productMacros.proteins,
                MACRO_FRACTION_DIGITS,
              ),
              label: PRODUCT_SHEET_COPY.proteins,
              color: macroColors.protein,
            },
            {
              key: "carbs",
              value: formatNumber(productMacros.carbs, MACRO_FRACTION_DIGITS),
              label: PRODUCT_SHEET_COPY.carbs,
              color: macroColors.carbs,
            },
            {
              key: "fats",
              value: formatNumber(productMacros.fats, MACRO_FRACTION_DIGITS),
              label: PRODUCT_SHEET_COPY.fats,
              color: macroColors.fat,
            },
          ]
        : [],
      confirmLabel: selectedMeal
        ? PRODUCT_SHEET_COPY.describeAddTo(selectedMeal.name)
        : PRODUCT_SHEET_COPY.add,
      isLoading: createEntry.isPending,
      onDecrease: () =>
        setProductAmount(amount =>
          Math.max(amountInput.min, amount - amountInput.step),
        ),
      onIncrease: () =>
        setProductAmount(amount =>
          Math.min(amountInput.max, amount + amountInput.step),
        ),
      onConfirm: confirmProduct,
      onClose: closeProduct,
    },
  }
}

export type AddFoodState = ReturnType<typeof useAddFood>

export default useAddFood
