import { LATE_MEAL_TOLERANCE_IN_SECONDS } from "@/constants/dashboard/meals"
import { FindNextPlanMealInput } from "./types"

export const findNextPlanMeal = ({
  meals,
  entries,
  nowInSeconds,
}: FindNextPlanMealInput) => {
  const loggedMealIds = new Set(entries.map(entry => entry.mealId))

  return (
    meals
      .sort((a, b) => a.scheduledTimeInSeconds - b.scheduledTimeInSeconds)
      .find(
        meal =>
          !loggedMealIds.has(meal.id) &&
          meal.foods.length > 0 &&
          meal.scheduledTimeInSeconds >=
            nowInSeconds - LATE_MEAL_TOLERANCE_IN_SECONDS,
      ) ?? null
  )
}
