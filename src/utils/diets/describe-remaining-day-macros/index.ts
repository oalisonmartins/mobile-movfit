import { MEAL_MACRO_KEYS } from "@/constants/diets/meal-status"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import { joinWithAnd } from "@/utils/join-with-and"
import { formatNumber } from "@/utils/numbers/format-number"
import { DescribeRemainingDayMacrosInput } from "./types"

/** "9 g de proteína e 28 g de gordura": o que a API diz que falta no dia. */
export const describeRemainingDayMacros = ({
  dayStatus,
}: DescribeRemainingDayMacrosInput) => {
  const remainingMacros = MEAL_MACRO_KEYS.filter(
    macroKey => dayStatus.macros[macroKey].status === "MISSING",
  )

  if (remainingMacros.length === 0) {
    return null
  }

  return joinWithAnd(
    remainingMacros.map(macroKey =>
      DIET_EDITOR_COPY.describeGramsOf(
        formatNumber(Math.round(dayStatus.macros[macroKey].remaining)),
        DIET_EDITOR_COPY.dayMacroNames[macroKey],
      ),
    ),
  )
}
