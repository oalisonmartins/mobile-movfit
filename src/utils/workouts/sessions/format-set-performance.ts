import { formatDecimal } from "@/utils/numbers/format-decimal"

interface FormatSetPerformanceInput {
  weightInKg: number | null
  reps: number | null
  isBodyweight: boolean
}

const formatWeight = (weightInKg: number) => formatDecimal(weightInKg, Number.isInteger(weightInKg) ? 0 : 1)

export const formatSetPerformance = ({ weightInKg, reps, isBodyweight }: FormatSetPerformanceInput) => {
  const repsLabel = reps === null ? "—" : String(reps)

  if (weightInKg === null || weightInKg === 0) {
    return isBodyweight ? `Corpo × ${repsLabel}` : `${repsLabel} reps`
  }

  return `${isBodyweight ? "+" : ""}${formatWeight(weightInKg)} kg × ${repsLabel}`
}
