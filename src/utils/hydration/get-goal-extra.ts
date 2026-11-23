import type { HydrationGoalBreakdown } from "@/types/hydration-goal-breakdown"

export const getGoalExtra = (breakdown: HydrationGoalBreakdown) =>
  breakdown.training + breakdown.pregnancyOrLactation + (breakdown.climate ?? 0)
