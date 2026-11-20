import { GRAMS_PER_OUNCE } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"

export const toGrams = (value: number, unitSystem: UnitSystem) => {
  return unitSystem === "IMPERIAL" ? value * GRAMS_PER_OUNCE : value
}
