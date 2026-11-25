import { MEAL_MACRO_KEYS } from "@/constants/diets/meal-status"
import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal } from "@/types/diet-portion-plan"
import { formatNumber } from "@/utils/numbers/format-number"
import { describeMacroValue } from "./describe-macro-value"

/** Barras de macro da refeição a partir da avaliação feita pela API. */
export const buildMealMacros = (plannedMeal: PlannedMeal) => {
  return MEAL_MACRO_KEYS.map(macroKey => {
    const evaluation = plannedMeal.status.macros[macroKey]

    return {
      key: macroKey,
      label: DIET_EDITOR_COPY.macros.labels[macroKey],
      valueLabel: describeMacroValue({
        status: evaluation.status,
        difference: formatNumber(Math.abs(evaluation.remaining)),
      }),
      isOnTarget: evaluation.status === "ON_TARGET",
      progress: evaluation.progress,
    }
  })
}
