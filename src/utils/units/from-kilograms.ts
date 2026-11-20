import { KILOGRAMS_PER_POUND } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"

export const fromKilograms = (value: number, unitSystem: UnitSystem) => {
  const converted =
    unitSystem === "IMPERIAL" ? value / KILOGRAMS_PER_POUND : value

  return Math.round(converted * 100) / 100
}
