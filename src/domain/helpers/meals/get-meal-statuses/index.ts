import {
  MEAL_CURRENT_WINDOW_IN_SECONDS,
  type MealStatus,
} from "@/domain/constants/meal-status"
import { getLoggedStatus } from "./get-logged-status"
import { GetMealStatusesInput } from "./types"

export function getMealStatuses({
  meals,
  entries,
  isToday,
  nowInSeconds,
}: GetMealStatusesInput) {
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
      // biome-ignore format: ternário legível
      const upcomingStatus = hasNext
        ? "upcoming"
        : "next"

      statuses.set(meal.id, upcomingStatus)
      hasNext = true
      return
    }

    const windowEndInSeconds = Math.min(
      nextMeal?.scheduledTimeInSeconds ?? Number.POSITIVE_INFINITY,
      meal.scheduledTimeInSeconds + MEAL_CURRENT_WINDOW_IN_SECONDS,
    )
    const isCurrent = nowInSeconds < windowEndInSeconds

    // biome-ignore format: ternário legível
    const pastStatus = isCurrent
      ? "current"
      : "missed"

    statuses.set(meal.id, pastStatus)
  })

  return statuses
}
