import { HYDRATION_COPY } from "@/copies/screens/hydration"
import type { HydrationGoalBreakdown } from "@/types/hydration-goal-breakdown"

export const describeGoalReasons = (breakdown: HydrationGoalBreakdown) => {
  const reasons: string[] = []

  if ((breakdown.climate ?? 0) > 0) {
    reasons.push(HYDRATION_COPY.reasons.heat)
  }

  if (breakdown.training > 0) {
    reasons.push(HYDRATION_COPY.reasons.workout)
  }

  if (breakdown.pregnancyOrLactation > 0) {
    reasons.push(HYDRATION_COPY.reasons.pregnancy)
  }

  return reasons
}
