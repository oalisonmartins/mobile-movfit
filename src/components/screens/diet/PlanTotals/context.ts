import { createContext, useContext } from "react"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import type { PlannedNutrients } from "@/utils/nutrition/to-planned-nutrients"

interface PlanTotalsContextValue {
  planned: PlannedNutrients
  progress: NutritionProgressItem[] | undefined
}

export const PlanTotalsContext = createContext<PlanTotalsContextValue | null>(
  null,
)

export const usePlanTotals = () => {
  const context = useContext(PlanTotalsContext)

  if (!context) {
    throw new Error("usePlanTotals must be used within PlanTotals.Root")
  }

  return context
}
