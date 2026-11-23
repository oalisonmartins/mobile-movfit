import type { MealDraft } from "@/types/diet-draft"
import type { DietPortionPlan } from "@/types/diet-portion-plan"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"

export const findPlannedMeal = (
  plan: DietPortionPlan | undefined,
  meal: MealDraft,
) => {
  const scheduledTimeInSeconds = parseClockToSeconds(meal.time)

  return plan?.meals.find(
    plannedMeal =>
      plannedMeal.scheduledTimeInSeconds === scheduledTimeInSeconds &&
      plannedMeal.name === meal.name.trim(),
  )
}
