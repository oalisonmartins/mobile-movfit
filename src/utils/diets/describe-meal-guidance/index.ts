import { CALORIE_TOLERANCE } from "@/constants/diets/meal-status"
import { DIET_EDITOR_COPY } from "@/presentation/copies/screens/diet-editor"
import { findMissingSourceHint } from "../find-missing-source-hint"
import { MealGuidanceInput } from "./types"

const { guidance: COPY } = DIET_EDITOR_COPY

export const describeMealGuidance = ({
  plannedMeal,
  hasSuggestions,
}: MealGuidanceInput) => {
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
