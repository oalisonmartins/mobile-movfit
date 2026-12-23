import type { WorkoutDay } from "@/shared/types/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export function findWorkoutDay(
  workoutDays: WorkoutDay[] | undefined,
  weekDay = getTodayWeekDay(),
) {
  return workoutDays?.find(workoutDay => {
    return workoutDay.weekDay === weekDay
  })
}
