import * as Haptics from "expo-haptics"
import { useState } from "react"
import { useUnistyles } from "react-native-unistyles"
import { FOOD_AMOUNT_INPUT } from "@/constants/food-amount"
import { FOOD_SOURCE_LABELS } from "@/constants/food-sources"
import type { Food } from "@/domain/types/diet"
import { toast } from "@/infrastructure/lib/toast"
import type { IconName } from "@/presentation/components/shared/icon"
import {
  ADD_FOOD_COPY,
  PRODUCT_SHEET_COPY,
} from "@/presentation/copies/screens/add-food"
import { useCreateNutritionEntry } from "@/presentation/hooks/data/nutrition/use-create-nutrition-entry"
import type { LoggingMeal } from "@/presentation/hooks/use-logging-meal"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useRecentFoods } from "@/presentation/stores/recent-foods"
import { scaleMacros } from "@/utils/foods/scale-macros"
import { clamp } from "@/utils/numbers/clamp"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatFoodAmount } from "@/utils/units/format-food-amount"
import { fromGrams } from "@/utils/units/from-grams"
import { toGrams } from "@/utils/units/to-grams"

const MACRO_FRACTION_DIGITS = 1

interface SecondaryAction {
  label: string
  onPress: () => void
}

interface Input {
  loggingMeal: LoggingMeal
  icon: IconName
  secondaryAction?: SecondaryAction
  onAdded: () => void
  onClosed?: () => void
}

export const toLogErrorMessage = (error: unknown) =>
  error instanceof Error ? error.message : ADD_FOOD_COPY.logError

export const useProductSheet = ({
  loggingMeal,
  icon,
  secondaryAction,
  onAdded,
  onClosed,
}: Input) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { unitSystem } = useUnitSystem()
  const amountInput = FOOD_AMOUNT_INPUT[unitSystem]
  const recentFoods = useRecentFoods(({ state }) => state.items)
  const addRecentFood = useRecentFoods(({ actions }) => actions.add)
  const createEntry = useCreateNutritionEntry()
  const [food, setFood] = useState<Food | null>(null)
  const [amount, setAmount] = useState<number>(amountInput.initial)
  const { selectedMeal } = loggingMeal

  const getDefaultAmount = (item: Food) => {
    const recentGrams = recentFoods.find(
      recent => recent.food.id === item.id,
    )?.grams

    if (recentGrams === undefined) return amountInput.initial

    return clamp(
      Math.round(fromGrams(recentGrams, unitSystem)),
      amountInput.min,
      amountInput.max,
    )
  }

  const addFood = async (item: Food, grams: number) => {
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

  const open = (item: Food) => {
    setFood(item)
    setAmount(getDefaultAmount(item))
  }

  const close = () => {
    setFood(null)
    onClosed?.()
  }

  const confirm = async () => {
    if (!food) return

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
      onDecrease: () =>
        setAmount(current =>
          Math.max(amountInput.min, current - amountInput.step),
        ),
      onIncrease: () =>
        setAmount(current =>
          Math.min(amountInput.max, current + amountInput.step),
        ),
      onConfirm: confirm,
      onClose: close,
    },
  }
}
