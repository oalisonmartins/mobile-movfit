import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import { formatDecimal } from "../numbers/format-decimal"

export const formatWeight = (
  value: number,
  unitSystem: UnitSystem,
  fractionDigits = 1,
) => {
  return `${formatDecimal(value, fractionDigits)} ${UNIT_LABELS[unitSystem].weight}`
}
