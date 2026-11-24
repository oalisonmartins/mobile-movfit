import type { WeekTrailStatus } from "@/types/workout-volume"

interface GetWeekTrailStatusInput {
  isWorkoutDay: boolean
  isCompleted: boolean
  dayIndex: number
  todayIndex: number
}

export const getWeekTrailStatus = ({
  isWorkoutDay,
  isCompleted,
  dayIndex,
  todayIndex,
}: GetWeekTrailStatusInput): WeekTrailStatus => {
  if (isCompleted) return "done"
  if (!isWorkoutDay) return "rest"
  if (dayIndex === todayIndex) return "today"
  if (dayIndex < todayIndex) return "missed"
  return "pending"
}
