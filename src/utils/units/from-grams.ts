import { GRAMS_PER_OUNCE } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"

export const fromGrams = (value: number, unitSystem: UnitSystem) => {
  // biome-ignore format: ternário legível
  const converted = unitSystem === "IMPERIAL"
    ? value / GRAMS_PER_OUNCE
    : value

  return Math.round(converted * 100) / 100
}
