import { addDays, startOfWeek } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { API_DATE_FORMAT } from "@/shared/constants/date-formats"
import { WEEK_DAYS } from "@/shared/enums/week-day"
import type { WorkoutPlanStreak, WorkoutStreak } from "@/shared/types/workout"

export function parseWorkoutPlanStreak(
  streak: WorkoutPlanStreak,
  today = nowInTimezone(),
): WorkoutStreak {
  const completedDays = new Set(
    streak.days
      .filter(day => {
        return day.status === "COMPLETED"
      })
      .map(day => {
        return day.date.slice(0, API_DATE_FORMAT.length)
      }),
  )

  const monday = startOfWeek(today, { weekStartsOn: 1 })

  return {
    currentStreakInDays: streak.currentStreakInDays,
    bestStreakInDays: streak.bestStreakInDays,
    week: WEEK_DAYS.map((_, dayIndex) => {
      return completedDays.has(toApiDate(addDays(monday, dayIndex)))
    }),
  }
}
