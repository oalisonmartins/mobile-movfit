import { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import { MEASUREMENT_RANGES } from "@/presentation/constants/schemas/onboarding"
import { decimalTextSchema } from "./decimal-text"

export function heightTextSchema(unitSystem: UnitSystem) {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].height
  const unit = UNIT_LABELS[unitSystem].length

  return decimalTextSchema("a altura", min, max, unit).refine(
    Number.isInteger,
    `Use um valor inteiro em ${unit}`,
  )
}
