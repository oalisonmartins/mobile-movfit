import type { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import {
  WEEK_ABBREVIATION,
  WEEKLY_CHANGE_DECIMALS,
} from "@/presentation/constants/macro-target/formats"
import { getWeightChangeSign } from "./get-weight-change-sign"

export function formatWeeklyWeightChange(
  value: number,
  unitSystem: UnitSystem,
) {
  const sign = getWeightChangeSign(value)
  const amount = formatDecimal(Math.abs(value), WEEKLY_CHANGE_DECIMALS)

  return `${sign}${amount} ${UNIT_LABELS[unitSystem].weight}/${WEEK_ABBREVIATION}`
}
