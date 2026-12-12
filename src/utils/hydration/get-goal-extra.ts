import type { HydrationGoalBreakdown } from "@/domain/types/hydration-goal-breakdown"

export const getGoalExtra = (breakdown: HydrationGoalBreakdown) => {
  return (
    breakdown.training +
    breakdown.pregnancyOrLactation +
    (breakdown.climate ?? 0)
  )
}
