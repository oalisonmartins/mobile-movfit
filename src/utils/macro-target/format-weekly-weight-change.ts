import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import { formatDecimal } from "@/utils/numbers/format-decimal"

const WEEKLY_CHANGE_DECIMALS = 2
const WEEK_ABBREVIATION = "sem"

export const formatWeeklyWeightChange = (
  value: number,
  unitSystem: UnitSystem,
) => {
  const sign = value > 0 ? "+" : value < 0 ? "−" : ""
  const amount = formatDecimal(Math.abs(value), WEEKLY_CHANGE_DECIMALS)

  return `${sign}${amount} ${UNIT_LABELS[unitSystem].weight}/${WEEK_ABBREVIATION}`
}
