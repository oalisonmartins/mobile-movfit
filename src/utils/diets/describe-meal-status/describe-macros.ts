import { MACRO_TOLERANCE, MEAL_MACRO_KEYS } from "@/constants/diets/meal-status"
import type { PlannedMeal } from "@/domain/types/diet-portion-plan"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { findMissingSourceHint } from "../find-missing-source-hint"

const { mealStatus: COPY } = DIET_EDITOR_COPY

export const describeMacros = (plannedMeal: PlannedMeal) => {
  const missingSource = findMissingSourceHint(plannedMeal)

  if (missingSource) {
    return COPY.missingSource[missingSource]
  }

  if (plannedMeal.hints.includes("FIXED_AMOUNTS_EXCEED_TARGET")) {
    return COPY.fixedAmountsExceedTarget
  }

  const { deviation } = plannedMeal.fit
  const [largestMacroKey] = [...MEAL_MACRO_KEYS].sort(
    (a, b) => Math.abs(deviation[b]) - Math.abs(deviation[a]),
  )

  if (Math.abs(deviation[largestMacroKey]) <= MACRO_TOLERANCE) {
    return null
  }

  if (deviation[largestMacroKey] < 0) {
    return COPY.missingMacro[largestMacroKey]
  }

  return COPY.exceededMacro[largestMacroKey]
}
