import type { HydrationGoalBreakdown } from "@/shared/types/hydration-goal-breakdown"

export function getGoalExtra(breakdown: HydrationGoalBreakdown) {
  return (
    breakdown.training +
    breakdown.pregnancyOrLactation +
    (breakdown.climate ?? 0)
  )
}
