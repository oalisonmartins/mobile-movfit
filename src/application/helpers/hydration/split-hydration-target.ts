import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { MILLILITERS_PER_LITER } from "@/domain/constants/hydration"
import type { UnitSystem } from "@/shared/enums/profile"

export function splitHydrationTarget(
  target: number,
  unitSystem: UnitSystem,
  litersLabel: string,
) {
  if (unitSystem === "METRIC") {
    return {
      value: formatNumber(target / MILLILITERS_PER_LITER, 1),
      unit: litersLabel,
    }
  }

  const [value = "", ...unitParts] = formatVolume(target, unitSystem).split(" ")

  return {
    value,
    unit: unitParts.join(" "),
  }
}
