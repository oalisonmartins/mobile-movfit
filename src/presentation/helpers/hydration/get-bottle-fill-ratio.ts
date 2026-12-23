import { BOTTLE_GOAL_LEVEL } from "@/presentation/constants/hydration"

export function getBottleFillRatio(consumed: number, target: number) {
  if (target <= 0) {
    return 0
  }

  return Math.min((consumed / target) * BOTTLE_GOAL_LEVEL, 1)
}
