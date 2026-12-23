import {
  MISSING_SOURCE_HINTS,
  MissingSourceHint,
} from "@/application/adapters/diet"
import type { PlannedMeal } from "@/shared/contracts/diet"

export function findMissingSourceHint(plannedMeal: PlannedMeal) {
  return plannedMeal.hints.find((hint): hint is MissingSourceHint => {
    return MISSING_SOURCE_HINTS.some(missingSource => {
      return missingSource === hint
    })
  })
}
