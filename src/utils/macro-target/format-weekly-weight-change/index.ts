import {
  WEEK_ABBREVIATION,
  WEEKLY_CHANGE_DECIMALS,
} from "@/constants/macro-target/formats"
import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import { formatDecimal } from "@/utils/numbers/format-decimal"
import { getWeightChangeSign } from "./get-weight-change-sign"

export const formatWeeklyWeightChange = (
  value: number,
  unitSystem: UnitSystem,
) => {
  const sign = getWeightChangeSign(value)
  const amount = formatDecimal(Math.abs(value), WEEKLY_CHANGE_DECIMALS)

  return `${sign}${amount} ${UNIT_LABELS[unitSystem].weight}/${WEEK_ABBREVIATION}`
}
