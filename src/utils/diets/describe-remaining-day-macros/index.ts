import { MEAL_MACRO_KEYS } from "@/constants/diets/meal-status"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { joinWithAnd } from "@/utils/join-with-and"
import { formatNumber } from "@/utils/numbers/format-number"
import { DescribeRemainingDayMacrosInput } from "./types"

export const describeRemainingDayMacros = ({
  dailyTarget,
  totals,
}: DescribeRemainingDayMacrosInput) => {
  const remainingMacros = MEAL_MACRO_KEYS.map(macroKey => ({
    key: macroKey,
    grams: Math.round(dailyTarget[macroKey] - totals[macroKey]),
  })).filter(macro => macro.grams > 0)

  if (remainingMacros.length === 0) {
    return null
  }

  return joinWithAnd(
    remainingMacros.map(macro =>
      DIET_EDITOR_COPY.describeGramsOf(
        formatNumber(macro.grams),
        DIET_EDITOR_COPY.dayMacroNames[macro.key],
      ),
    ),
  )
}
