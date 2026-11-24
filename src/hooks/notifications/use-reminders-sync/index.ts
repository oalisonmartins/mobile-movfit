import { TZDate } from "@date-fns/tz"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { useHydratedPreferences } from "@/hooks/preferences/use-hydrated-preferences"
import { meOptions } from "@/hooks/queries/user/use-me"
import { useForegroundNow } from "@/hooks/use-foreground-now"
import { usePreferences } from "@/stores/preferences"
import { getTimezone } from "@/utils/dates/get-timezone"
import { useMealReminders } from "./use-meal-reminders"
import { useReminderSync } from "./use-reminder-sync"
import { useWaterReminders } from "./use-water-reminders"
import { useWeeklySummaryReminders } from "./use-weekly-summary-reminders"
import { useWorkoutReminders } from "./use-workout-reminders"

export const useRemindersSync = () => {
  const {
    state: { notifications },
  } = usePreferences()
  const isPreferencesHydrated = useHydratedPreferences()
  const foregroundNow = useForegroundNow()

  const { data: timezone } = useQuery({
    ...meOptions(),
    select: user => user.profile?.timezone,
  })

  const from = useMemo(
    () => new TZDate(foregroundNow, timezone ?? getTimezone()),
    [foregroundNow, timezone],
  )

  const workoutReminders = useWorkoutReminders({
    isEnabled: notifications.workout,
    from,
  })
  const waterReminders = useWaterReminders({
    isEnabled: notifications.water,
    from,
  })
  const mealReminders = useMealReminders({
    isEnabled: notifications.meals,
    from,
  })
  const weeklySummaryReminders = useWeeklySummaryReminders({
    isEnabled: notifications.weekly,
    from,
  })

  useReminderSync({
    kind: "workout",
    reminders: workoutReminders.reminders,
    isReady: isPreferencesHydrated && workoutReminders.isReady,
  })
  useReminderSync({
    kind: "water",
    reminders: waterReminders.reminders,
    isReady: isPreferencesHydrated && waterReminders.isReady,
  })
  useReminderSync({
    kind: "meals",
    reminders: mealReminders.reminders,
    isReady: isPreferencesHydrated && mealReminders.isReady,
  })
  useReminderSync({
    kind: "weekly",
    reminders: weeklySummaryReminders.reminders,
    isReady: isPreferencesHydrated && weeklySummaryReminders.isReady,
  })
}
