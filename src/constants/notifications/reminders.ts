import { hoursToSeconds } from "date-fns"
import type { WeekDay } from "@/domain/enums/workout"
import type { NotificationOptionId } from "@/presentation/stores/preferences/types"

export const REMINDER_CHANNEL = {
  id: "reminders",
  name: "Lembretes",
} as const

export const REMINDER_ID_PREFIXES: Record<NotificationOptionId, string> = {
  workout: "workout-reminder-",
  hydration: "hydration-reminder-",
  meals: "meal-reminder-",
  weekly: "weekly-summary-reminder-",
}

// Daily slots use one repeating trigger each; on iOS a slot skipped today falls back to this many one-shot days.
// Worst case stays well under Android's 50 and iOS's 64 pending triggers.
export const DAILY_REMINDER_SCHEDULED_DAYS = 2

export const WORKOUT_REMINDER_SCHEDULED_DAYS = 7

export const WORKOUT_REMINDER_TIME_IN_SECONDS = hoursToSeconds(8)

export const HYDRATION_REMINDER_TIMES_IN_SECONDS = [10, 12, 14, 16, 18, 20].map(
  hoursToSeconds,
)

export const HYDRATION_PACE_START_IN_SECONDS = hoursToSeconds(8)

export const HYDRATION_PACE_END_IN_SECONDS = hoursToSeconds(20)

export const DEFAULT_MEAL_REMINDERS = [
  { id: "breakfast", scheduledTimeInSeconds: hoursToSeconds(8) },
  { id: "lunch", scheduledTimeInSeconds: hoursToSeconds(12.5) },
  { id: "snack", scheduledTimeInSeconds: hoursToSeconds(16) },
  { id: "dinner", scheduledTimeInSeconds: hoursToSeconds(20) },
] as const

export const WEEKLY_SUMMARY_REMINDER_WEEK_DAY: WeekDay = "SUNDAY"

export const WEEKLY_SUMMARY_REMINDER_TIME_IN_SECONDS = hoursToSeconds(19)

export const WEEKLY_SUMMARY_REMINDER_SCHEDULED_COUNT = 2
