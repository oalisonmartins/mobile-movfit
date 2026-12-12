import type { DietPortionPlan } from "@/domain/types/diet-portion-plan"
import type { DraftMeal } from "@/domain/types/draft-diet"
import { parseClockToSeconds } from "@/utils/dates/parse-clock-to-seconds"

export const findPlannedMeal = (
  plan: DietPortionPlan | undefined,
  meal: DraftMeal,
) => {
  const scheduledTimeInSeconds = parseClockToSeconds(meal.time)

  return plan?.meals.find(
    plannedMeal =>
      plannedMeal.scheduledTimeInSeconds === scheduledTimeInSeconds &&
      plannedMeal.name === meal.name.trim(),
  )
}
