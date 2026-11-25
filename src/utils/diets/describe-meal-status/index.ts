import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal } from "@/types/diet-portion-plan"
import { capitalize } from "@/utils/capitalize"
import { formatNumber } from "@/utils/numbers/format-number"

const { mealStatus: COPY } = DIET_EDITOR_COPY

/** Status da refeição a partir do que a API calculou. */
export const describeMealStatus = ({ status }: PlannedMeal) => {
  if (status.isOnTarget) {
    return {
      isOnTarget: true,
      label: COPY.onTarget,
    }
  }

  const { calories, issue } = status
  const difference = formatNumber(Math.abs(calories.remaining))
  const parts = [
    calories.status === "MISSING"
      ? COPY.describeMissingCalories(difference)
      : null,
    calories.status === "EXCEEDED"
      ? COPY.describeExceededCalories(difference)
      : null,
    issue ? COPY.issues[issue] : null,
  ].filter(part => part !== null)

  return {
    isOnTarget: false,
    label: capitalize(parts.join(" · ")),
  }
}
