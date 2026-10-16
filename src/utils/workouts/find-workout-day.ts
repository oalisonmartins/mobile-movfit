import { WorkoutPlan } from "@/types/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export const findWorkoutDay = (plan: WorkoutPlan | null | undefined, weekDay = getTodayWeekDay()) => {
  return plan?.workoutDays.find(workoutDay => workoutDay.weekDay === weekDay)
}
