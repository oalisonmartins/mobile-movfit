import { addDays, startOfWeek, subDays } from "date-fns"
import { WorkoutHistoryItem, WorkoutStreak } from "@/types/workout"
import { nowInTimezone } from "../dates/now-in-timezone"
import { toApiDate } from "../dates/to-api-date"

const DAYS_IN_WEEK = 7

export const getWorkoutStreak = (history: WorkoutHistoryItem[], today = nowInTimezone()): WorkoutStreak => {
  const workoutDays = new Set(history.map(workout => toApiDate(new Date(workout.finishedAt))))
  const hasWorkout = (date: Date) => workoutDays.has(toApiDate(date))

  let cursor = hasWorkout(today) ? today : subDays(today, 1)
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
