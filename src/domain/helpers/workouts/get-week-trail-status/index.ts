import type { WeekTrailStatus } from "@/shared/types/workout-volume"
import { GetWeekTrailStatusInput } from "./types"

export function getWeekTrailStatus({
  isWorkoutDay,
  isCompleted,
  dayIndex,
  todayIndex,
}: GetWeekTrailStatusInput): WeekTrailStatus {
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
