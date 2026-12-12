import { addDays, startOfWeek } from "date-fns"
import { API_DATE_FORMAT } from "@/constants/dates/formats"
import { WEEK_DAYS } from "@/domain/enums/workout"
import type { WorkoutPlanStreak, WorkoutStreak } from "@/domain/types/workout"
import { nowInTimezone } from "../dates/now-in-timezone"
import { toApiDate } from "../dates/to-api-date"

export const parseWorkoutPlanStreak = (
  streak: WorkoutPlanStreak,
  today = nowInTimezone(),
): WorkoutStreak => {
  const completedDays = new Set(
    streak.days
      .filter(day => day.status === "COMPLETED")
      .map(day => day.date.slice(0, API_DATE_FORMAT.length)),
  )

  const monday = startOfWeek(today, { weekStartsOn: 1 })

  return {
    currentStreakInDays: streak.currentStreakInDays,
    bestStreakInDays: streak.bestStreakInDays,
    week: WEEK_DAYS.map((_, dayIndex) =>
      completedDays.has(toApiDate(addDays(monday, dayIndex))),
    ),
  }
}
