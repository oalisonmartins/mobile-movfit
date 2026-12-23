import { formatLoad } from "@/application/helpers/units/format-load"
import { FormatSetPerformanceInput } from "./types"

export function formatSetPerformance({
  weightInKg,
  reps,
  isBodyweight,
  unitSystem,
}: FormatSetPerformanceInput) {
  // biome-ignore format: ternário legível
  const repsLabel = reps === null
    ? "—"
    : String(reps)

  const hasNoLoad = weightInKg === null || weightInKg === 0

  if (hasNoLoad && isBodyweight) {
    return `Corpo × ${repsLabel}`
  }

  if (hasNoLoad) {
    return `${repsLabel} reps`
  }

  if (isBodyweight) {
    return `+${formatLoad(weightInKg, unitSystem)} × ${repsLabel}`
  }

  return `${formatLoad(weightInKg, unitSystem)} × ${repsLabel}`
}
