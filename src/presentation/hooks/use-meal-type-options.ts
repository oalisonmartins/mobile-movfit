import { useMemo } from "react"
import { DEFAULT_MEAL_TYPES } from "@/application/adapters/diet"
import { useCustomMealType } from "@/presentation/stores/custom-meal-type"
import type { MealTypeOption } from "@/shared/contracts/diet"

export function useMealTypeOptions() {
  const customMealTypes = useCustomMealType(({ state }) => {
    return state.items
  })

  return useMemo<MealTypeOption[]>(() => {
    return [
      ...DEFAULT_MEAL_TYPES,
      ...customMealTypes.map(item => {
        return { ...item, isCustom: true }
      }),
    ]
  }, [customMealTypes])
}
