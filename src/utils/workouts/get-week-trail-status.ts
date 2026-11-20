import type { WeekTrailStatus } from "@/types/training-volume"

interface GetWeekTrailStatusInput {
  isTraining: boolean
  isCompleted: boolean
  dayIndex: number
  todayIndex: number
}

export const getWeekTrailStatus = ({
  isTraining,
  isCompleted,
  dayIndex,
  todayIndex,
}: GetWeekTrailStatusInput): WeekTrailStatus => {
  if (isCompleted) return "done"
  if (!isTraining) return "rest"
  if (dayIndex === todayIndex) return "today"
  if (dayIndex < todayIndex) return "missed"
  return "pending"
}
