import { HOUSEHOLD_UNIT_LABELS } from "@/constants/household-units"
import type { UnitSystem } from "@/enums/profile"
import type { HouseholdMeasure } from "@/types/diet-portion-plan"
import { formatNumber } from "@/utils/numbers/format-number"
import { formatFoodAmount } from "@/utils/units/format-food-amount"

const SEPARATOR = " · "
const QUANTITY_DECIMALS = 1

interface FormatHouseholdMeasureParams {
  measure: HouseholdMeasure | null
  amount: number
  unitSystem: UnitSystem
}

export const formatHouseholdMeasure = ({
  measure,
  amount,
  unitSystem,
}: FormatHouseholdMeasureParams) => {
  const amountLabel = formatFoodAmount(amount, unitSystem)

  if (!measure) return amountLabel

  const labels = HOUSEHOLD_UNIT_LABELS[measure.unit]
  const unitLabel = measure.quantity > 1 ? labels.plural : labels.singular

  return `${formatNumber(measure.quantity, QUANTITY_DECIMALS)} ${unitLabel}${SEPARATOR}${amountLabel}`
}
