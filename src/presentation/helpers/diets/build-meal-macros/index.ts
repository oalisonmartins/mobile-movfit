import { MACRO_TOLERANCE, MEAL_MACRO_KEYS } from "@/application/adapters/diet"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import type { PlannedMeal } from "@/shared/contracts/diet"
import { describeMacroValue } from "./describe-macro-value"

export function buildMealMacros(plannedMeal: PlannedMeal) {
  return MEAL_MACRO_KEYS.map(macroKey => {
    const target = plannedMeal.target[macroKey]
    const total = plannedMeal.totals[macroKey]
    const deviation = plannedMeal.fit.deviation[macroKey]
    const difference = formatNumber(Math.abs(target - total))
    const isOnTarget = Math.abs(deviation) <= MACRO_TOLERANCE

    // biome-ignore format: ternário legível
    const progress = target > 0
      ? Math.min(total / target, 1)
      : 0

    return {
      key: macroKey,
      label: DIET_EDITOR_COPY.macros.labels[macroKey],
      valueLabel: describeMacroValue({ isOnTarget, deviation, difference }),
      isOnTarget,
      progress,
    }
  })
}
