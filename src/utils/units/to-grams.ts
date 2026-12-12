import { GRAMS_PER_OUNCE } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"

export const toGrams = (value: number, unitSystem: UnitSystem) => {
  if (unitSystem === "IMPERIAL") {
    return value * GRAMS_PER_OUNCE
  }

  return value
}
