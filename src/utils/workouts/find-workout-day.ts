import type { WorkoutDay } from "@/types/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export const findWorkoutDay = (
  workoutDays: WorkoutDay[] | undefined,
  weekDay = getTodayWeekDay(),
) => {
  return workoutDays?.find(workoutDay => workoutDay.weekDay === weekDay)
}
