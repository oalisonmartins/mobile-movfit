import { PerformanceTrend } from "./types"

export function getTrend(difference: number): PerformanceTrend {
  if (difference > 0) {
    return "up"
  }

  return "down"
}
