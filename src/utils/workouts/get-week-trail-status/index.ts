import type { WeekTrailStatus } from "@/domain/types/workout-volume"
import { GetWeekTrailStatusInput } from "./types"

export const getWeekTrailStatus = ({
  isWorkoutDay,
  isCompleted,
  dayIndex,
  todayIndex,
}: GetWeekTrailStatusInput): WeekTrailStatus => {
  if (isCompleted) {
    return "done"
  }

  if (!isWorkoutDay) {
    return "rest"
  }

  if (dayIndex === todayIndex) {
    return "today"
  }

  if (dayIndex < todayIndex) {
    return "missed"
  }

  return "pending"
}
