import { MILLILITERS_PER_LITER } from "@/application/adapters/hydration"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatVolume } from "@/application/helpers/units/format-volume"
import { LITER_FRACTION_DIGITS } from "@/presentation/constants/hydration"
import { FormatHydrationAmountInput } from "./types"

export function formatHydrationAmount({
  amount,
  unitSystem,
  litersUnit,
}: FormatHydrationAmountInput) {
  if (unitSystem === "IMPERIAL") {
    return formatVolume(amount, unitSystem)
  }

  const liters = formatNumber(
    amount / MILLILITERS_PER_LITER,
    LITER_FRACTION_DIGITS,
  )

  return `${liters} ${litersUnit}`
}
