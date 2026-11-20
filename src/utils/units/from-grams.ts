import { GRAMS_PER_OUNCE } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"

export const fromGrams = (value: number, unitSystem: UnitSystem) => {
  const converted = unitSystem === "IMPERIAL" ? value / GRAMS_PER_OUNCE : value

  return Math.round(converted * 100) / 100
}
