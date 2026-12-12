import { DIET_TOLERANCE } from "@/constants/dashboard/week"
import { WeeklySummaryGoal } from "@/domain/types/weekly-summary"

export const isDietDayOnTarget = (goal: WeeklySummaryGoal | null) => {
  if (!goal || goal.target <= 0 || goal.consumed <= 0) {
    return false
  }

  return Math.abs(goal.consumed / goal.target - 1) <= DIET_TOLERANCE
}
