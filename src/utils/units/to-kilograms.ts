import { KILOGRAMS_PER_POUND } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"

export const toKilograms = (value: number, unitSystem: UnitSystem) => {
  if (unitSystem === "IMPERIAL") {
    return value * KILOGRAMS_PER_POUND
  }

  return value
}
