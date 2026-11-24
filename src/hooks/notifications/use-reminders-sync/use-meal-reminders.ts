import { useMemo } from "react"
import { useActiveDiet } from "@/hooks/queries/diet/use-active-diet"
import { useDietMeals } from "@/hooks/queries/diet/use-diet-meals"
import { useNutritionEntries } from "@/hooks/queries/nutrition/use-nutrition-entries"
import type { Reminder } from "@/types/reminder"
import { toApiDate } from "@/utils/dates/to-api-date"
import { buildMealReminders } from "@/utils/notifications/reminders/build-meal-reminders"
import type { RemindersInput } from "./types"

const NO_REMINDERS: Reminder[] = []

export const useMealReminders = ({ isEnabled, from }: RemindersInput) => {
  const diet = useActiveDiet()
  const meals = useDietMeals(diet.data?.id ?? "")
  const entries = useNutritionEntries(toApiDate(from))

  const isReady =
    !isEnabled ||
    (diet.isSuccess &&
      entries.isSuccess &&
      (diet.data === null || meals.isSuccess))

  const reminders = useMemo(() => {
    if (!isEnabled || !meals.data || !entries.data) {
      return NO_REMINDERS
    }

    return buildMealReminders({
      meals: meals.data,
      loggedMealIdsToday: entries.data.map(entry => entry.mealId),
      from,
    })
  }, [isEnabled, meals.data, entries.data, from])

  return { reminders, isReady }
}
