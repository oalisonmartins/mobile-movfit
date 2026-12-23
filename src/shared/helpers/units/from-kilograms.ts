import { KILOGRAMS_PER_POUND } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"

export function fromKilograms(value: number, unitSystem: UnitSystem) {
  // biome-ignore format: ternário legível
  const converted = unitSystem === "IMPERIAL"
    ? value / KILOGRAMS_PER_POUND
    : value

  return Math.round(converted * 100) / 100
}
