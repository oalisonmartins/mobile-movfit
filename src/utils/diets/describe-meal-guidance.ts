import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal } from "@/types/diet-portion-plan"
import {
  CALORIE_TOLERANCE,
  findMissingSourceHint,
} from "@/utils/diets/describe-meal-status"

const { guidance: COPY } = DIET_EDITOR_COPY

interface MealGuidanceInput {
  plannedMeal: PlannedMeal
  hasSuggestions: boolean
}

export const describeMealGuidance = ({
  plannedMeal,
  hasSuggestions,
}: MealGuidanceInput) => {
  if (plannedMeal.fit.status === "ON_TARGET") return null

  if (plannedMeal.hints.includes("FIXED_AMOUNTS_EXCEED_TARGET"))
    return {
      title: COPY.fixedAmountsTitle,
      description: COPY.fixedAmountsDescription,
    }

  if (plannedMeal.fit.deviation.calories > CALORIE_TOLERANCE)
    return {
      title: COPY.exceededTitle,
      description: COPY.exceededDescription,
    }

  const missingSource = findMissingSourceHint(plannedMeal)

  return {
    title: missingSource ? COPY.missingSource[missingSource] : COPY.missing,
    description: hasSuggestions ? COPY.pickSuggestion : COPY.addAnyFood,
  }
}
