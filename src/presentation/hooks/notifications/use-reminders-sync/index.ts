import { TZDate } from "@date-fns/tz"
import { useMemo } from "react"
import { getTimezone } from "@/application/helpers/dates/get-timezone"
import { useGetUserTimezone } from "@/application/hooks/data/user/use-get-user-timezone"
import { useNotificationPermissionRequest } from "@/presentation/hooks/notifications/use-notification-permission-request"
import { useForegroundNow } from "@/presentation/hooks/use-foreground-now"
import { usePreferences } from "@/presentation/stores/preferences"
import { useHydrationReminders } from "./use-hydration-reminders"
import { useMealReminders } from "./use-meal-reminders"
import { useReminderSync } from "./use-reminder-sync"
import { useWeeklySummaryReminders } from "./use-weekly-summary-reminders"
import { useWorkoutReminders } from "./use-workout-reminders"

export function useRemindersSync() {
  const {
    state: { notifications },
  } = usePreferences()
  const foregroundNow = useForegroundNow()
  const hasEnabledReminder = Object.values(notifications).some(Boolean)
  const isPermissionRequested =
    useNotificationPermissionRequest(hasEnabledReminder)
  const isSyncReady = isPermissionRequested || !hasEnabledReminder

  const { data: timezone } = useGetUserTimezone()

  const from = useMemo(() => {
    return new TZDate(foregroundNow, timezone ?? getTimezone())
  }, [foregroundNow, timezone])

  const workoutReminders = useWorkoutReminders({
    isEnabled: notifications.workout,
    from,
  })
  const hydrationReminders = useHydrationReminders({
    isEnabled: notifications.hydration,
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
    isReady: isSyncReady && workoutReminders.isReady,
  })
  useReminderSync({
    kind: "hydration",
    reminders: hydrationReminders.reminders,
    isReady: isSyncReady && hydrationReminders.isReady,
  })
  useReminderSync({
    kind: "meals",
    reminders: mealReminders.reminders,
    isReady: isSyncReady && mealReminders.isReady,
  })
  useReminderSync({
    kind: "weekly",
    reminders: weeklySummaryReminders.reminders,
    isReady: isSyncReady && weeklySummaryReminders.isReady,
  })
}
