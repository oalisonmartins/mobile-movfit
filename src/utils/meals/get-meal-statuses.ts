import {
  MEAL_CURRENT_WINDOW_IN_SECONDS,
  MEAL_ON_TARGET_RATIO,
  type MealStatus,
} from "@/constants/meal-status"
import type { DietMeal } from "@/types/diet"
import type { NutritionEntry } from "@/types/nutrition-entry"

interface GetMealStatusesInput {
  meals: DietMeal[]
  entries: NutritionEntry[]
  isToday: boolean
  nowInSeconds: number
}

const getLoggedStatus = (
  meal: DietMeal,
  entries: NutritionEntry[],
): MealStatus | null => {
  const mealEntries = entries.filter(entry => entry.mealId === meal.id)

  if (mealEntries.length === 0) return null

  const plannedCalories = meal.foods.reduce(
    (total, food) => total + food.calories,
    0,
  )
  const loggedCalories = mealEntries.reduce(
    (total, entry) => total + entry.macros.calories,
    0,
  )
  const isOnTarget =
    plannedCalories === 0 ||
    loggedCalories >= plannedCalories * MEAL_ON_TARGET_RATIO

  return isOnTarget ? "done" : "partial"
}

export const getMealStatuses = ({
  meals,
  entries,
  isToday,
  nowInSeconds,
}: GetMealStatusesInput) => {
  const statuses = new Map<string, MealStatus>()
  let hasNext = false

  meals.forEach((meal, mealIndex) => {
    const loggedStatus = getLoggedStatus(meal, entries)
    const nextMeal = meals[mealIndex + 1]

    if (loggedStatus) {
      statuses.set(meal.id, loggedStatus)
      return
    }

    if (!isToday) {
      statuses.set(meal.id, "missed")
      return
    }

    if (nowInSeconds < meal.scheduledTimeInSeconds) {
      statuses.set(meal.id, hasNext ? "upcoming" : "next")
      hasNext = true
      return
    }

    const windowEndInSeconds = Math.min(
      nextMeal?.scheduledTimeInSeconds ?? Number.POSITIVE_INFINITY,
      meal.scheduledTimeInSeconds + MEAL_CURRENT_WINDOW_IN_SECONDS,
    )
    const isCurrent = nowInSeconds < windowEndInSeconds

    statuses.set(meal.id, isCurrent ? "current" : "missed")
  })

  return statuses
}
