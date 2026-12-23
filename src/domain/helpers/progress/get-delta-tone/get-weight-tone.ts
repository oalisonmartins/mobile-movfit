import { Goal } from "@/shared/enums/profile"
import { DeltaTone } from "./types"

export function getWeightTone(
  goal: Goal | undefined,
  difference: number,
): DeltaTone {
  if (goal === "LOSE_FAT" && difference < 0) {
    return "success"
  }

  if (goal === "GAIN_MUSCLE" && difference > 0) {
    return "success"
  }

  return "neutral"
}
