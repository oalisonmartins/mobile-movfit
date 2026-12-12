import { WeeklySummaryGoal } from "@/domain/types/weekly-summary"

export const toRatio = (goal: WeeklySummaryGoal | null) => {
  if (goal && goal.target > 0) {
    return goal.consumed / goal.target
  }

  return 0
}
