import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { UNIT_LABELS } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"

export function formatWeight(
  value: number,
  unitSystem: UnitSystem,
  fractionDigits = 1,
) {
  return `${formatDecimal(value, fractionDigits)} ${UNIT_LABELS[unitSystem].weight}`
}
