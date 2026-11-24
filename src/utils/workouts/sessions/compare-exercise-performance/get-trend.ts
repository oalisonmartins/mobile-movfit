import { PerformanceTrend } from "./types"

export const getTrend = (difference: number): PerformanceTrend => {
  if (difference > 0) {
    return "up"
  }

  return "down"
}
