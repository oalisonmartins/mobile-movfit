const SIGNIFICANT_GAP_RATIO = 0.1

export type CalorieGapDirection = "below" | "above" | "within"

export const getCalorieGap = (dietCalories: number, targetCalories: number) => {
  const difference = dietCalories - targetCalories
  const ratio = targetCalories > 0 ? Math.abs(difference) / targetCalories : 0
  const isSignificant = ratio > SIGNIFICANT_GAP_RATIO
  const direction: CalorieGapDirection = !isSignificant
    ? "within"
    : difference < 0
      ? "below"
      : "above"

  return {
    difference: Math.abs(difference),
    isSignificant,
    direction,
  }
}
