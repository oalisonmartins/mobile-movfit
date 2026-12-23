import { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import { MEASUREMENT_RANGES } from "@/presentation/constants/schemas/onboarding"
import { decimalTextSchema } from "./decimal-text"

export function bodyMeasurementTextSchema(unitSystem: UnitSystem) {
  const { min, max } = MEASUREMENT_RANGES[unitSystem].measure

  return decimalTextSchema("a medida", min, max, UNIT_LABELS[unitSystem].length)
}
