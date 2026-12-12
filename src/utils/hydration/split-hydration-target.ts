import { MILLILITERS_PER_LITER } from "@/constants/hydration"
import type { UnitSystem } from "@/domain/enums/profile"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatVolume } from "@/utils/units/format-volume"

export const splitHydrationTarget = (
  target: number,
  unitSystem: UnitSystem,
  litersLabel: string,
) => {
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
