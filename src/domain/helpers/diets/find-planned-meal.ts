import { parseClockToSeconds } from "@/shared/helpers/dates/parse-clock-to-seconds"
import type { DietPortionPlan } from "@/shared/types/diet-portion-plan"
import type { DraftMeal } from "@/shared/types/draft-diet"

export function findPlannedMeal(
  plan: DietPortionPlan | undefined,
  meal: DraftMeal,
) {
  const scheduledTimeInSeconds = parseClockToSeconds(meal.time)

  return plan?.meals.find(plannedMeal => {
    return (
      plannedMeal.scheduledTimeInSeconds === scheduledTimeInSeconds &&
      plannedMeal.name === meal.name.trim()
    )
  })
}
