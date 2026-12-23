import type { WeekSplit } from "@/shared/types/workout-volume"

export function findWeekSplitDay(
  weekSplit: WeekSplit,
  workoutDayId: string | undefined,
) {
  return weekSplit.days.find(day => {
    return day.workoutDay?.id === workoutDayId
  })
}
