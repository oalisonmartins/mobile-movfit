import { WEEK_DAYS, type WeekDay } from "@/enums/workout"
import type { WorkoutPlan } from "@/types/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export const findNextWorkoutDay = (plan: WorkoutPlan | null | undefined, from: WeekDay = getTodayWeekDay()) => {
  const startIndex = WEEK_DAYS.indexOf(from)

  for (let offset = 1; offset <= WEEK_DAYS.length; offset++) {
    const weekDay = WEEK_DAYS[(startIndex + offset) % WEEK_DAYS.length]
    const workoutDay = plan?.workoutDays.find(day => day.weekDay === weekDay)

    if (workoutDay && !workoutDay.isRest) {
      return workoutDay
    }
  }

  return undefined
}
