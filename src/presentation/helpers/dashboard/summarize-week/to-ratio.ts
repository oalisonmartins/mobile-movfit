import { WeeklySummaryGoal } from "@/application/contracts/weekly-summary"

export function toRatio(goal: WeeklySummaryGoal | null) {
  if (goal && goal.target > 0) {
    return goal.consumed / goal.target
  }

  return 0
}
