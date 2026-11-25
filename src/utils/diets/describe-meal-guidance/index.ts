import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import { MealGuidanceInput } from "./types"

const { guidance: COPY } = DIET_EDITOR_COPY

/** Orientação da refeição a partir do código que a API devolve. */
export const describeMealGuidance = ({
  plannedMeal,
  hasSuggestions,
}: MealGuidanceInput) => {
  const { guidance } = plannedMeal.status

  if (!guidance) {
    return null
  }

  if (guidance === "FIXED_AMOUNTS_EXCEED_TARGET") {
    return {
      title: COPY.titles[guidance],
      description: COPY.fixedAmountsDescription,
    }
  }

  if (guidance === "EXCEEDED_TARGET") {
    return {
      title: COPY.titles[guidance],
      description: COPY.exceededDescription,
    }
  }

  return {
    title: COPY.titles[guidance],
    description: hasSuggestions ? COPY.pickSuggestion : COPY.addAnyFood,
  }
}
