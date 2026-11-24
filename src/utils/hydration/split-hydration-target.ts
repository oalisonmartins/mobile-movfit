import type { UnitSystem } from "@/enums/profile"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatVolume } from "@/utils/units/format-volume"

const MILLILITERS_PER_LITER = 1000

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

  return { value, unit: unitParts.join(" ") }
}
