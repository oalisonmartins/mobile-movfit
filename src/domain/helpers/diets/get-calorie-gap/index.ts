import { SIGNIFICANT_GAP_RATIO } from "@/domain/constants/diets/calorie-gap"
import { getCalorieGapDirection } from "./get-calorie-gap-direction"

export function getCalorieGap(dietCalories: number, targetCalories: number) {
  const difference = dietCalories - targetCalories

  // biome-ignore format: ternário legível
  const ratio = targetCalories > 0
    ? Math.abs(difference) / targetCalories
    : 0

  const isSignificant = ratio > SIGNIFICANT_GAP_RATIO
  const direction = getCalorieGapDirection({ difference, isSignificant })

  return {
    difference: Math.abs(difference),
    isSignificant,
    direction,
  }
}
