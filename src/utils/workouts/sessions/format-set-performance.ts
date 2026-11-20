import type { UnitSystem } from "@/enums/profile"
import { formatLoad } from "@/utils/units/format-load"

interface FormatSetPerformanceInput {
  weightInKg: number | null
  reps: number | null
  isBodyweight: boolean
  unitSystem: UnitSystem
}

export const formatSetPerformance = ({
  weightInKg,
  reps,
  isBodyweight,
  unitSystem,
}: FormatSetPerformanceInput) => {
  const repsLabel = reps === null ? "—" : String(reps)

  if (weightInKg === null || weightInKg === 0) {
    return isBodyweight ? `Corpo × ${repsLabel}` : `${repsLabel} reps`
  }

  return `${isBodyweight ? "+" : ""}${formatLoad(weightInKg, unitSystem)} × ${repsLabel}`
}
