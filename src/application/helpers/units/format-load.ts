import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { UNIT_LABELS } from "@/shared/constants/units"
import type { UnitSystem } from "@/shared/enums/profile"
import { fromKilograms } from "@/shared/helpers/units/from-kilograms"

export function formatLoad(weightInKg: number, unitSystem: UnitSystem) {
  const weight = fromKilograms(weightInKg, unitSystem)

  // biome-ignore format: ternário legível
  const fractionDigits = Number.isInteger(weight)
    ? 0
    : 1

  return `${formatDecimal(weight, fractionDigits)} ${UNIT_LABELS[unitSystem].weight}`
}
