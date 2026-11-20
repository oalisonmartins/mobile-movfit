import { KILOGRAMS_PER_POUND } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"

export const toKilograms = (value: number, unitSystem: UnitSystem) => {
  return unitSystem === "IMPERIAL" ? value * KILOGRAMS_PER_POUND : value
}
