import { differenceInSeconds, startOfDay } from "date-fns"
import { useMemo } from "react"
import { DEFAULT_MEAL_REMINDERS } from "@/application/constants/notifications/reminders"
import type { Reminder } from "@/application/contracts/reminder"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { findNearestMealId } from "@/application/helpers/notifications/reminders/find-nearest-meal-id"
import { useGetActiveDiet } from "@/application/hooks/data/diet/use-get-active-diet"
import { useGetDietMeals } from "@/application/hooks/data/diet/use-get-diet-meals"
import { useGetNutritionEntries } from "@/application/hooks/data/nutrition/use-get-nutrition-entries"
import { useGetNutritionProgress } from "@/application/hooks/data/nutrition/use-get-nutrition-progress"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { buildMealReminders } from "@/presentation/helpers/notifications/reminders/build-meal-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

const DEFAULT_MEALS = DEFAULT_MEAL_REMINDERS.map(meal => {
  return {
    ...meal,
    name: REMINDERS_COPY.meal.defaultNames[meal.id],
  }
})

export function useMealReminders({ isEnabled, from }: RemindersInput) {
  const today = toApiDate(from)
  const diet = useGetActiveDiet()
  const meals = useGetDietMeals(diet.data?.id ?? "")
  const entries = useGetNutritionEntries(today)
  const nutrition = useGetNutritionProgress(today)

  const calories = nutrition.data?.items.find(item => {
    return item.key === "calories"
  })
  const isCalorieTargetMetToday =
    calories !== undefined &&
    calories.target > 0 &&
    calories.consumed >= calories.target

  // A failed progress request only skips the calorie check, so it must not block the sync.
  const isReady =
    !isEnabled ||
    (diet.isSuccess &&
      entries.isSuccess &&
      !nutrition.isPending &&
      (diet.data === null || meals.isSuccess))

  const hasDiet = diet.data !== null
  const scheduledMeals = hasDiet ? meals.data : DEFAULT_MEALS

  const reminders = useMemo(() => {
    if (!isEnabled || !scheduledMeals || !entries.data) {
      return NO_REMINDERS
    }

    const dayStart = startOfDay(from)
    // Entries logged without a diet carry no meal id, so they count for the default slot nearest to when they were logged.
    const loggedMealIdsToday = entries.data.flatMap(entry => {
      const mealId = hasDiet
        ? entry.mealId
        : findNearestMealId(
            DEFAULT_MEALS,
            differenceInSeconds(new Date(entry.date), dayStart),
          )

      return mealId ? [mealId] : []
    })

    return buildMealReminders({
      meals: scheduledMeals,
      loggedMealIdsToday,
      isCalorieTargetMetToday,
      from,
    })
  }, [
    isEnabled,
    hasDiet,
    scheduledMeals,
    entries.data,
    isCalorieTargetMetToday,
    from,
  ])

  return { reminders, isReady }
}
