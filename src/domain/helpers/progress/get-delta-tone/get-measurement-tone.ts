import { SITES_WHERE_DECREASE_IS_PROGRESS } from "@/domain/constants/progress/delta-tone"
import { BodyMeasurementSite } from "@/shared/enums/body-measurement"
import { Goal } from "@/shared/enums/profile"
import { DeltaTone } from "./types"

export function getMeasurementTone(
  goal: Goal | undefined,
  difference: number,
  site: BodyMeasurementSite,
): DeltaTone {
  const isDecreaseProgress = SITES_WHERE_DECREASE_IS_PROGRESS.includes(site)

  if (isDecreaseProgress) {
    const wantsLeaner = goal === "LOSE_FAT" || goal === "RECOMPOSITION"

    if (wantsLeaner && difference < 0) {
      return "success"
    }

    return "neutral"
  }

  const wantsMuscle = goal === "GAIN_MUSCLE" || goal === "RECOMPOSITION"

  if (wantsMuscle && difference > 0) {
    return "success"
  }

  return "neutral"
}
