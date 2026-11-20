import { UNIT_LABELS } from "@/constants/units"
import type { UnitSystem } from "@/enums/profile"
import { formatDecimal } from "../numbers/format-decimal"
import { fromKilograms } from "./from-kilograms"

export const formatLoad = (weightInKg: number, unitSystem: UnitSystem) => {
  const weight = fromKilograms(weightInKg, unitSystem)
  const fractionDigits = Number.isInteger(weight) ? 0 : 1

  return `${formatDecimal(weight, fractionDigits)} ${UNIT_LABELS[unitSystem].weight}`
}
