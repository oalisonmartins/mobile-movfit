import { formatLoad } from "@/application/helpers/units/format-load"
import { UnitSystem } from "@/shared/enums/profile"
import { LoadGroup } from "./types"

export function formatLoadGroup(
  loadGroup: LoadGroup,
  isBodyweight: boolean,
  unitSystem: UnitSystem,
) {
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
