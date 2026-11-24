import { BOTTLE_GOAL_LEVEL } from "@/constants/hydration"

export const getBottleFillRatio = (consumed: number, target: number) => {
  if (target <= 0) {
    return 0
  }

  return Math.min((consumed / target) * BOTTLE_GOAL_LEVEL, 1)
}
