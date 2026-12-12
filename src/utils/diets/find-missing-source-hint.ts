import {
  MISSING_SOURCE_HINTS,
  MissingSourceHint,
} from "@/constants/diets/meal-status"
import type { PlannedMeal } from "@/domain/types/diet-portion-plan"

export const findMissingSourceHint = (plannedMeal: PlannedMeal) => {
  return plannedMeal.hints.find((hint): hint is MissingSourceHint => {
    return MISSING_SOURCE_HINTS.some(missingSource => missingSource === hint)
  })
}
