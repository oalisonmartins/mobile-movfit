import { DIET_EDITOR_COPY } from "@/copies/screens/diet-editor"
import type { PlannedMeal } from "@/types/diet-portion-plan"
import { capitalize } from "@/utils/capitalize"
import { describeCalories } from "./describe-calories"
import { describeMacros } from "./describe-macros"

const { mealStatus: COPY } = DIET_EDITOR_COPY

export const describeMealStatus = (plannedMeal: PlannedMeal) => {
  if (plannedMeal.fit.status === "ON_TARGET") {
    return {
      isOnTarget: true,
      label: COPY.onTarget,
    }
  }

  const parts = [describeCalories(plannedMeal), describeMacros(plannedMeal)]
    .filter(part => part !== null)
    .join(" · ")

  if (!parts) {
    return {
      isOnTarget: true,
      label: COPY.onTarget,
    }
  }

  return {
    isOnTarget: false,
    label: capitalize(parts),
  }
}
