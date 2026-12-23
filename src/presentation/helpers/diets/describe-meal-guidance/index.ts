import { CALORIE_TOLERANCE } from "@/application/adapters/diet"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { findMissingSourceHint } from "@/presentation/helpers/diets/find-missing-source-hint"
import { MealGuidanceInput } from "./types"

const { guidance: COPY } = DIET_EDITOR_COPY

export function describeMealGuidance({
  plannedMeal,
  hasSuggestions,
}: MealGuidanceInput) {
  if (plannedMeal.fit.status === "ON_TARGET") {
    return null
  }

  if (plannedMeal.hints.includes("FIXED_AMOUNTS_EXCEED_TARGET")) {
    return {
      title: COPY.fixedAmountsTitle,
      description: COPY.fixedAmountsDescription,
    }
  }

  if (plannedMeal.fit.deviation.calories > CALORIE_TOLERANCE) {
    return {
      title: COPY.exceededTitle,
      description: COPY.exceededDescription,
    }
  }

  const missingSource = findMissingSourceHint(plannedMeal)

  // biome-ignore format: ternário legível
  return {
    title: missingSource
      ? COPY.missingSource[missingSource]
      : COPY.missing,
    description: hasSuggestions
      ? COPY.pickSuggestion
      : COPY.addAnyFood,
  }
}
