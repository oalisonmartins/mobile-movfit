import { UnitSystem } from "@/application/adapters/profile"
import { UNIT_LABELS } from "@/application/adapters/units"
import { MEASUREMENT_RANGES } from "@/presentation/constants/schemas/onboarding"

export function describeRange(
  unitSystem: UnitSystem,
  kind: "weight" | "measure",
) {
  const { min, max } = MEASUREMENT_RANGES[unitSystem][kind]
  const unit =
    kind === "weight"
      ? UNIT_LABELS[unitSystem].weight
      : UNIT_LABELS[unitSystem].length

  return `entre ${min} e ${max} ${unit}`
}
