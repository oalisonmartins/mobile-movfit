import { WEEK_DAYS, type WeekDay } from "@/shared/enums/week-day"
import type { WorkoutDay } from "@/shared/types/workout"
import { getTodayWeekDay } from "./get-today-week-day"

export function findNextWorkoutDay(
  workoutDays: WorkoutDay[] | undefined,
  from: WeekDay = getTodayWeekDay(),
) {
  const startIndex = WEEK_DAYS.indexOf(from)

  for (let offset = 1; offset <= WEEK_DAYS.length; offset++) {
    const weekDay = WEEK_DAYS[(startIndex + offset) % WEEK_DAYS.length]
    const workoutDay = workoutDays?.find(day => {
      return day.weekDay === weekDay
    })

    if (workoutDay && !workoutDay.isRest) {
      return workoutDay
    }
  }

  return undefined
}
