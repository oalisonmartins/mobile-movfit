import { CALORIE_TOLERANCE } from "@/constants/diets/meal-status"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal } from "@/types/diet-portion-plan"
import { formatNumber } from "@/utils/numbers/format-number"

const { mealStatus: COPY } = DIET_EDITOR_COPY

export const describeCalories = (plannedMeal: PlannedMeal) => {
  const deviation = plannedMeal.fit.deviation.calories

  if (Math.abs(deviation) <= CALORIE_TOLERANCE) {
    return null
  }

  const difference = formatNumber(
    Math.abs(plannedMeal.target.calories - plannedMeal.totals.calories),
  )

  if (deviation < 0) {
    return COPY.describeMissingCalories(difference)
  }

  return COPY.describeExceededCalories(difference)
}
