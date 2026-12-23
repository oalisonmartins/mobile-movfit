import { KILOGRAMS_PER_POUND } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"

export function toKilograms(value: number, unitSystem: UnitSystem) {
  if (unitSystem === "IMPERIAL") {
    return value * KILOGRAMS_PER_POUND
  }

  return value
}
