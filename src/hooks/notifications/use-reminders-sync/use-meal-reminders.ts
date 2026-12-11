import { differenceInSeconds, startOfDay } from "date-fns"
import { useMemo } from "react"
import { DEFAULT_MEAL_REMINDERS } from "@/constants/notifications/reminders"
import { REMINDERS_COPY } from "@/copies/notifications/reminders"
import { useActiveDiet } from "@/hooks/data/diet/use-active-diet"
import { useDietMeals } from "@/hooks/data/diet/use-diet-meals"
import { useNutritionEntries } from "@/hooks/data/nutrition/use-nutrition-entries"
import { useNutritionProgress } from "@/hooks/data/nutrition/use-nutrition-progress"
import type { Reminder } from "@/types/reminder"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildMealReminders } from "@/utils/notifications/reminders/build-meal-reminders"
import { findNearestMealId } from "@/utils/notifications/reminders/find-nearest-meal-id"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

const DEFAULT_MEALS = DEFAULT_MEAL_REMINDERS.map(meal => ({
  ...meal,
  name: REMINDERS_COPY.meal.defaultNames[meal.id],
}))

export const useMealReminders = ({ isEnabled, from }: RemindersInput) => {
  const today = toApiDate(from)
  const diet = useActiveDiet()
  const meals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(today)
  const nutrition = useNutritionProgress(today)

  const calories = nutrition.data?.items.find(item => item.key === "calories")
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
