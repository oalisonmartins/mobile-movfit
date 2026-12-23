import { formatLoad } from "@/application/helpers/units/format-load"
import { FormatProgressionTargetInput } from "./types"

export function formatProgressionTarget({
  target,
  isBodyweight,
  unitSystem,
}: FormatProgressionTargetInput) {
  const reps = `${target.reps} reps`

  if (target.weightInKg === null && isBodyweight) {
    return `Peso corporal × ${reps}`
  }

  if (target.weightInKg === null) {
    return `Carga a definir × ${reps}`
  }

  const weight = formatLoad(target.weightInKg, unitSystem)

  if (isBodyweight) {
    return `Corpo + ${weight} × ${reps}`
  }

  return `${weight} × ${reps}`
}
