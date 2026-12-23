import { LATE_MEAL_TOLERANCE_IN_SECONDS } from "@/presentation/constants/dashboard/meals"
import { FindNextPlanMealInput } from "./types"

export function findNextPlanMeal({
  meals,
  entries,
  nowInSeconds,
}: FindNextPlanMealInput) {
  const loggedMealIds = new Set(
    entries.map(entry => {
      return entry.mealId
    }),
  )

  return (
    meals
      .sort((a, b) => {
        return a.scheduledTimeInSeconds - b.scheduledTimeInSeconds
      })
      .find(meal => {
        return (
          !loggedMealIds.has(meal.id) &&
          meal.foods.length > 0 &&
          meal.scheduledTimeInSeconds >=
            nowInSeconds - LATE_MEAL_TOLERANCE_IN_SECONDS
        )
      }) ?? null
  )
}
