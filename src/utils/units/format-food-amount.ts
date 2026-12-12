import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import { formatNumber } from "../numbers/format-number"

export const formatFoodAmount = (value: number, unitSystem: UnitSystem) => {
  // biome-ignore format: ternário legível
  const fractionDigits = unitSystem === "IMPERIAL"
    ? 1
    : 0

  return `${formatNumber(value, fractionDigits)} ${UNIT_LABELS[unitSystem].foodAmount}`
}
