import { UnitSystem } from "@/domain/enums/profile"
import { formatLoad } from "@/utils/units/format-load"
import { LoadGroup } from "./types"

export const formatLoadGroup = (
  loadGroup: LoadGroup,
  isBodyweight: boolean,
  unitSystem: UnitSystem,
) => {
  const reps = loadGroup.reps.join(", ")

  if (loadGroup.weightInKg <= 0) {
    return `${reps} reps`
  }

  const load = formatLoad(loadGroup.weightInKg, unitSystem)

  if (isBodyweight) {
    return `+${load} × ${reps}`
  }

  return `${load} × ${reps}`
}
