import { hoursToSeconds } from "date-fns"
import type { ReminderKind } from "@/domain/types/reminder"
import type { WeekDay } from "@/shared/enums/week-day"

export const REMINDER_ID_PREFIXES: Record<ReminderKind, string> = {
  workout: "workout-reminder-",
  hydration: "hydration-reminder-",
  meals: "meal-reminder-",
  weekly: "weekly-summary-reminder-",
}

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
