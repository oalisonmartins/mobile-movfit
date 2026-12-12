import { PACE_DECIMALS } from "@/constants/macro-target/formats"
import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/domain/enums/profile"
import { formatDecimal } from "@/utils/numbers/format-decimal"

export const describeExpectedPace = (value: number, unitSystem: UnitSystem) => {
  if (value === 0) {
    return "Manter o peso"
  }

  const amount = `${formatDecimal(Math.abs(value), PACE_DECIMALS)} ${UNIT_LABELS[unitSystem].weight}`

  if (value < 0) {
    return `Perder cerca de ${amount} por semana`
  }

  return `Ganhar cerca de ${amount} por semana`
}
