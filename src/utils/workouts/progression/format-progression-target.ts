import type { UnitSystem } from "@/enums/profile"
import type { ProgressionTarget } from "@/types/progression"
import { formatLoad } from "@/utils/units/format-load"

interface FormatProgressionTargetInput {
  target: ProgressionTarget
  isBodyweight: boolean
  unitSystem: UnitSystem
}

export const formatProgressionTarget = ({
  target,
  isBodyweight,
  unitSystem,
}: FormatProgressionTargetInput) => {
  const reps = `${target.reps} reps`

  if (target.weightInKg === null)
    return isBodyweight
      ? `Peso corporal × ${reps}`
      : `Carga a definir × ${reps}`

  const weight = formatLoad(target.weightInKg, unitSystem)

  return isBodyweight ? `Corpo + ${weight} × ${reps}` : `${weight} × ${reps}`
}
