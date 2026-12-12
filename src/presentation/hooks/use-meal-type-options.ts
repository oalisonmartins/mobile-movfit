import { useMemo } from "react"
import { DEFAULT_MEAL_TYPES } from "@/constants/meal-types"
import type { MealTypeOption } from "@/domain/types/meal-type"
import { useCustomMealType } from "@/presentation/stores/custom-meal-type"

export const useMealTypeOptions = () => {
  const customMealTypes = useCustomMealType(({ state }) => state.items)

  return useMemo<MealTypeOption[]>(
    () => [
      ...DEFAULT_MEAL_TYPES,
      ...customMealTypes.map(item => ({ ...item, isCustom: true })),
    ],
    [customMealTypes],
  )
}
