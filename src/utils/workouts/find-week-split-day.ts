import type { WeekSplit } from "@/types/workout-volume"

export const findWeekSplitDay = (
  weekSplit: WeekSplit,
  workoutDayId: string | undefined,
) => weekSplit.days.find(day => day.workoutDay?.id === workoutDayId)
