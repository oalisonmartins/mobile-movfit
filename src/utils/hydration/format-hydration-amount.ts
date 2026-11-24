import type { UnitSystem } from "@/enums/profile"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatVolume } from "@/utils/units/format-volume"

const MILLILITERS_PER_LITER = 1000
const LITER_FRACTION_DIGITS = 2

interface Input {
  amount: number
  unitSystem: UnitSystem
  litersUnit: string
}

export const formatHydrationAmount = ({
  amount,
  unitSystem,
  litersUnit,
}: Input) => {
  if (unitSystem === "IMPERIAL") return formatVolume(amount, unitSystem)

  const liters = formatNumber(
    amount / MILLILITERS_PER_LITER,
    LITER_FRACTION_DIGITS,
  )

  return `${liters} ${litersUnit}`
}
