import { createContext, useContext } from "react"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"

interface CalorieBudgetContextValue {
  progress: NutritionProgressItem[] | undefined
}

export const CalorieBudgetContext =
  createContext<CalorieBudgetContextValue | null>(null)

export const useCalorieBudget = () => {
  const context = useContext(CalorieBudgetContext)

  if (!context)
    throw new Error(
      "CalorieBudget parts must be used inside CalorieBudget.Root",
    )

  return context
}
