import type { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { PACE_DECIMALS } from "@/presentation/constants/macro-target/formats"

export function describeExpectedPace(value: number, unitSystem: UnitSystem) {
  if (value === 0) {
    return "Manter o peso"
  }

  const amount = `${formatDecimal(Math.abs(value), PACE_DECIMALS)} ${UNIT_LABELS[unitSystem].weight}`

  if (value < 0) {
    return `Perder cerca de ${amount} por semana`
  }

  return `Ganhar cerca de ${amount} por semana`
}
