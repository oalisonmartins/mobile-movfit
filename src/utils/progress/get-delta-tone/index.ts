import { getMeasurementTone } from "./get-measurement-tone"
import { getWeightTone } from "./get-weight-tone"
import { DeltaTone, GetDeltaToneInput } from "./types"

export const getDeltaTone = (input: GetDeltaToneInput): DeltaTone => {
  if (input.difference === 0) {
    return "neutral"
  }

  if (input.kind === "weight") {
    return getWeightTone(input.goal, input.difference)
  }

  return getMeasurementTone(input.goal, input.difference, input.site)
}
