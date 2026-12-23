import * as Haptics from "expo-haptics"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import { scaleMacros } from "@/application/adapters/diet"
import { fromGrams, toGrams } from "@/application/adapters/units"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import { useCreateNutritionEntry } from "@/application/hooks/data/nutrition/use-create-nutrition-entry"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { FOOD_AMOUNT_INPUT } from "@/presentation/constants/food-amount"
import { FOOD_SOURCE_LABELS } from "@/presentation/constants/food-sources"
import {
  ADD_FOOD_COPY,
  PRODUCT_SHEET_COPY,
} from "@/presentation/copies/screens/add-food"
import type { UseLoggingMealReturn } from "@/presentation/hooks/use-logging-meal"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import type { Food } from "@/shared/contracts/diet"
import { clamp } from "@/shared/helpers/numbers/clamp"
import { toast } from "@/shared/lib/toast"
import type { IconName } from "@/shared/types/icon"

const MACRO_FRACTION_DIGITS = 1

interface SecondaryAction {
  label: string
  onPress: () => void
}

interface Input {
  loggingMeal: UseLoggingMealReturn
  icon: IconName
  secondaryAction?: SecondaryAction
  onAdded: () => void
  onClosed?: () => void
}

export function toLogErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : ADD_FOOD_COPY.logError
}

export function useProductSheet({
  loggingMeal,
  icon,
  secondaryAction,
  onAdded,
  onClosed,
}: Input) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { unitSystem } = useUnitSystem()
  const amountInput = FOOD_AMOUNT_INPUT[unitSystem]
  const recentFoods = useRecentFoods(({ state }) => {
    return state.items
  })
  const addRecentFood = useRecentFoods(({ actions }) => {
    return actions.add
  })
  const createEntry = useCreateNutritionEntry()
  const [food, setFood] = useState<Food | null>(null)
  const [amount, setAmount] = useState<number>(amountInput.initial)
  const { selectedMeal } = loggingMeal

  function getDefaultAmount(item: Food) {
    const recentGrams = recentFoods.find(recent => {
      return recent.food.id === item.id
    })?.grams

    if (recentGrams === undefined) {
      return amountInput.initial
    }

    return clamp(
      Math.round(fromGrams(recentGrams, unitSystem)),
      amountInput.min,
      amountInput.max,
    )
  }

  async function addFood(item: Food, grams: number) {
    await createEntry.mutateAsync({
      foodId: item.id,
      amountConsumed: fromGrams(grams, unitSystem),
      consumedAt: loggingMeal.getConsumedAt(),
      mealId: selectedMeal?.id,
      dietId: loggingMeal.dietId,
    })
    addRecentFood({ food: item, grams })
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)
    toast.success(ADD_FOOD_COPY.describeAdded(item.name))
  }

  function open(item: Food) {
    setFood(item)
    setAmount(getDefaultAmount(item))
  }

  function close() {
    setFood(null)
    onClosed?.()
  }

  async function confirm() {
    if (!food) {
      return
    }

    try {
      await addFood(food, toGrams(amount, unitSystem))
      setFood(null)
      onAdded()
    } catch (error) {
      toast.error(toLogErrorMessage(error))
    }
  }

  const macros = food ? scaleMacros(food, toGrams(amount, unitSystem)) : null
  const macroColors = colors.progress.macros

  return {
    open,
    addFood,
    getDefaultAmount,
    isAdding: createEntry.isPending,
    sheet: {
      isVisible: food !== null,
      icon,
      title: food?.name ?? "",
      subtitle: food
        ? [food.brand, FOOD_SOURCE_LABELS[food.source]]
            .filter(Boolean)
            .join(" · ")
        : "",
      amountLabel: formatFoodAmount(amount, unitSystem),
      canDecrease: amount - amountInput.step >= amountInput.min,
      canIncrease: amount + amountInput.step <= amountInput.max,
      facts: macros
        ? [
            {
              key: "calories",
              value: formatNumber(macros.calories),
              label: PRODUCT_SHEET_COPY.calories,
              color: colors.text.primary,
            },
            {
              key: "proteins",
              value: formatNumber(macros.proteins, MACRO_FRACTION_DIGITS),
              label: PRODUCT_SHEET_COPY.proteins,
              color: macroColors.protein,
            },
            {
              key: "carbs",
              value: formatNumber(macros.carbs, MACRO_FRACTION_DIGITS),
              label: PRODUCT_SHEET_COPY.carbs,
              color: macroColors.carbs,
            },
            {
              key: "fats",
              value: formatNumber(macros.fats, MACRO_FRACTION_DIGITS),
              label: PRODUCT_SHEET_COPY.fats,
              color: macroColors.fat,
            },
          ]
        : [],
      confirmLabel: selectedMeal
        ? PRODUCT_SHEET_COPY.describeAddTo(selectedMeal.name)
        : PRODUCT_SHEET_COPY.add,
      isLoading: createEntry.isPending,
      secondaryAction,
      onDecrease: () => {
        setAmount(current => {
          return Math.max(amountInput.min, current - amountInput.step)
        })
      },
      onIncrease: () => {
        setAmount(current => {
          return Math.min(amountInput.max, current + amountInput.step)
        })
      },
      onConfirm: confirm,
      onClose: close,
    },
  }
}
