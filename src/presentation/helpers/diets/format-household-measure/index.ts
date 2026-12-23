import { formatNumber } from "@/application/helpers/numbers/format-number"
import { formatFoodAmount } from "@/application/helpers/units/format-food-amount"
import {
  HOUSEHOLD_MEASURE_QUANTITY_DECIMALS,
  HOUSEHOLD_MEASURE_SEPARATOR,
} from "@/presentation/constants/diets/household-measure"
import { HOUSEHOLD_UNIT_LABELS } from "@/presentation/constants/household-units"
import { FormatHouseholdMeasureInput } from "./types"

export function formatHouseholdMeasure({
  measure,
  amount,
  unitSystem,
}: FormatHouseholdMeasureInput) {
  const amountLabel = formatFoodAmount(amount, unitSystem)

  if (!measure) {
    return amountLabel
  }

  const labels = HOUSEHOLD_UNIT_LABELS[measure.unit]

  // biome-ignore format: ternário legível
  const unitLabel = measure.quantity > 1
    ? labels.plural
    : labels.singular

  const quantity = formatNumber(
    measure.quantity,
    HOUSEHOLD_MEASURE_QUANTITY_DECIMALS,
  )

  return `${quantity} ${unitLabel}${HOUSEHOLD_MEASURE_SEPARATOR}${amountLabel}`
}
