import type { BodyMeasurementSite } from "@/enums/body-measurement"
import type { Goal } from "@/enums/profile"

type DeltaTone = "success" | "neutral"

type GetDeltaToneInput =
  | { goal?: Goal; difference: number; kind: "weight" }
  | {
      goal?: Goal
      difference: number
      kind: "measurement"
      site: BodyMeasurementSite
    }

const SITES_WHERE_DECREASE_IS_PROGRESS: BodyMeasurementSite[] = [
  "ABDOMEN",
  "WAIST",
  "HIPS",
  "CORE",
]

const getWeightTone = (
  goal: Goal | undefined,
  difference: number,
): DeltaTone => {
  if (goal === "LOSE_FAT") {
    return difference < 0 ? "success" : "neutral"
  }

  if (goal === "GAIN_MUSCLE") {
    return difference > 0 ? "success" : "neutral"
  }

  return "neutral"
}

const getMeasurementTone = (
  goal: Goal | undefined,
  difference: number,
  site: BodyMeasurementSite,
): DeltaTone => {
  const isDecreaseProgress = SITES_WHERE_DECREASE_IS_PROGRESS.includes(site)

  if (isDecreaseProgress) {
    const wantsLeaner = goal === "LOSE_FAT" || goal === "RECOMPOSITION"

    return wantsLeaner && difference < 0 ? "success" : "neutral"
  }

  const wantsMuscle = goal === "GAIN_MUSCLE" || goal === "RECOMPOSITION"

  return wantsMuscle && difference > 0 ? "success" : "neutral"
}

export const getDeltaTone = (input: GetDeltaToneInput): DeltaTone => {
  if (input.difference === 0) {
    return "neutral"
  }

  if (input.kind === "weight") {
    return getWeightTone(input.goal, input.difference)
  }

  return getMeasurementTone(input.goal, input.difference, input.site)
}
