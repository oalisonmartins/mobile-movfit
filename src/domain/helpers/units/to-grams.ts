import { GRAMS_PER_OUNCE } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"

export function toGrams(value: number, unitSystem: UnitSystem) {
  if (unitSystem === "IMPERIAL") {
    return value * GRAMS_PER_OUNCE
  }

  return value
}
