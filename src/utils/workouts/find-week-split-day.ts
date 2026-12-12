import type { WeekSplit } from "@/domain/types/workout-volume"

export const findWeekSplitDay = (
  weekSplit: WeekSplit,
  workoutDayId: string | undefined,
) => {
  return weekSplit.days.find(day => day.workoutDay?.id === workoutDayId)
}
