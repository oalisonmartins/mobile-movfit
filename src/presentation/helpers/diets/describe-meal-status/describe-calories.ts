import { CALORIE_TOLERANCE } from "@/application/adapters/diet"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import type { PlannedMeal } from "@/shared/contracts/diet"

const { mealStatus: COPY } = DIET_EDITOR_COPY

export function describeCalories(plannedMeal: PlannedMeal) {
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
