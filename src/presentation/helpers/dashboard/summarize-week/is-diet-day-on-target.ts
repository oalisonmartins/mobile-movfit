import { WeeklySummaryGoal } from "@/application/contracts/weekly-summary"
import { DIET_TOLERANCE } from "@/presentation/constants/dashboard/week"

export function isDietDayOnTarget(goal: WeeklySummaryGoal | null) {
  if (!goal || goal.target <= 0 || goal.consumed <= 0) {
    return false
  }

  return Math.abs(goal.consumed / goal.target - 1) <= DIET_TOLERANCE
}
