import type { HydrationGoalBreakdown } from "@/domain/types/hydration-goal-breakdown"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"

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
