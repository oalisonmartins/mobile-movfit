import { MEAL_MACRO_KEYS } from "@/application/adapters/diet"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { joinWithAnd } from "@/shared/helpers/join-with-and"
import { DescribeRemainingDayMacrosInput } from "./types"

export function describeRemainingDayMacros({
  dailyTarget,
  totals,
}: DescribeRemainingDayMacrosInput) {
  const remainingMacros = MEAL_MACRO_KEYS.map(macroKey => {
    return {
      key: macroKey,
      grams: Math.round(dailyTarget[macroKey] - totals[macroKey]),
    }
  }).filter(macro => {
    return macro.grams > 0
  })

  if (remainingMacros.length === 0) {
    return null
  }

  return joinWithAnd(
    remainingMacros.map(macro => {
      return DIET_EDITOR_COPY.describeGramsOf(
        formatNumber(macro.grams),
        DIET_EDITOR_COPY.dayMacroNames[macro.key],
      )
    }),
  )
}
