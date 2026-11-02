import type { ProgressionTarget } from "@/types/progression"
import { formatDecimal } from "@/utils/numbers/format-decimal"

interface FormatProgressionTargetInput {
  target: ProgressionTarget
  isBodyweight: boolean
}

export const formatProgressionTarget = ({ target, isBodyweight }: FormatProgressionTargetInput) => {
  const reps = `${target.reps} reps`

  if (target.weightInKg === null) return isBodyweight ? `Peso corporal × ${reps}` : `Carga a definir × ${reps}`

  const weight = `${formatDecimal(target.weightInKg, Number.isInteger(target.weightInKg) ? 0 : 1)} kg`

  return isBodyweight ? `Corpo + ${weight} × ${reps}` : `${weight} × ${reps}`
}
