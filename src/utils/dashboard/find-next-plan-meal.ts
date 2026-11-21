import type { DietMeal } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"

const LATE_MEAL_TOLERANCE_IN_SECONDS = 90 * 60

interface FindNextPlanMealInput {
  meals: DietMeal[]
  entries: NutritionEntry[]
  nowInSeconds: number
}

export const findNextPlanMeal = ({
  meals,
  entries,
  nowInSeconds,
}: FindNextPlanMealInput) => {
  const loggedMealIds = new Set(entries.map(entry => entry.mealId))

  return (
    [...meals]
      .sort(
        (first, second) =>
          first.scheduledTimeInSeconds - second.scheduledTimeInSeconds,
      )
      .find(
        meal =>
          !loggedMealIds.has(meal.id) &&
          meal.foods.length > 0 &&
          meal.scheduledTimeInSeconds >=
            nowInSeconds - LATE_MEAL_TOLERANCE_IN_SECONDS,
      ) ?? null
  )
}
