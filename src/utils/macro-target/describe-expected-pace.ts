import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import { formatDecimal } from "@/utils/numbers/format-decimal"

const PACE_DECIMALS = 2

export const describeExpectedPace = (value: number, unitSystem: UnitSystem) => {
  if (value === 0) return "Manter o peso"

  const amount = `${formatDecimal(Math.abs(value), PACE_DECIMALS)} ${UNIT_LABELS[unitSystem].weight}`

  return value < 0
    ? `Perder cerca de ${amount} por semana`
    : `Ganhar cerca de ${amount} por semana`
}
