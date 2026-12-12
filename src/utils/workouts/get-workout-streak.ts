import { addDays, startOfWeek, subDays } from "date-fns"
import { DAYS_IN_WEEK } from "@/constants/dates/days-in-week"
import { WorkoutStreak } from "@/domain/types/workout"
import type { WorkoutSession } from "@/domain/types/workout-session"
import { nowInTimezone } from "../dates/now-in-timezone"
import { toApiDate } from "../dates/to-api-date"

export const getWorkoutStreak = (
  sessions: WorkoutSession[],
  today = nowInTimezone(),
): WorkoutStreak => {
  const workoutDays = new Set(
    sessions.map(session =>
      toApiDate(new Date(session.completedAt ?? session.startedAt)),
    ),
  )

  const hasWorkout = (date: Date) => {
    return workoutDays.has(toApiDate(date))
  }

  // biome-ignore format: ternário legível
  let cursor = hasWorkout(today)
    ? today
    : subDays(today, 1)
  let currentStreakInDays = 0

  while (hasWorkout(cursor)) {
    currentStreakInDays++
    cursor = subDays(cursor, 1)
  }

  const monday = startOfWeek(today, { weekStartsOn: 1 })

  const week = Array.from({ length: DAYS_IN_WEEK }, (_, dayIndex) => {
    return hasWorkout(addDays(monday, dayIndex))
  })

  return {
    currentStreakInDays,
    bestStreakInDays: currentStreakInDays,
    week,
  }
}
