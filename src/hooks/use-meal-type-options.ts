import { useMemo } from "react"
import { DEFAULT_MEAL_TYPES } from "@/constants/meal-types"
import { useCustomMealType } from "@/stores/custom-meal-type"
import type { MealTypeOption } from "@/types/meal-type"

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
