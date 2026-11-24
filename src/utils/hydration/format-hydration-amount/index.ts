import {
  LITER_FRACTION_DIGITS,
  MILLILITERS_PER_LITER,
} from "@/constants/hydration"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatVolume } from "@/utils/units/format-volume"
import { FormatHydrationAmountInput } from "./types"

export const formatHydrationAmount = ({
  amount,
  unitSystem,
  litersUnit,
}: FormatHydrationAmountInput) => {
  if (unitSystem === "IMPERIAL") {
    return formatVolume(amount, unitSystem)
  }

  const liters = formatNumber(
    amount / MILLILITERS_PER_LITER,
    LITER_FRACTION_DIGITS,
  )

  return `${liters} ${litersUnit}`
}
