import { addDays, startOfWeek, subDays } from "date-fns"
import { nowInTimezone } from "@/application/helpers/dates/now-in-timezone"
import { toApiDate } from "@/application/helpers/dates/to-api-date"
import { DAYS_IN_WEEK } from "@/shared/constants/dates/days-in-week"
import { WorkoutStreak } from "@/shared/types/workout"
import type { WorkoutSession } from "@/shared/types/workout-session"

export function getWorkoutStreak(
  sessions: WorkoutSession[],
  today = nowInTimezone(),
): WorkoutStreak {
  const workoutDays = new Set(
    sessions.map(session => {
      return toApiDate(new Date(session.completedAt ?? session.startedAt))
    }),
  )

  function hasWorkout(date: Date) {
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
