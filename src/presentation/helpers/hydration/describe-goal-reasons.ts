import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import type { HydrationGoalBreakdown } from "@/shared/contracts/hydration"

export function describeGoalReasons(breakdown: HydrationGoalBreakdown) {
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
