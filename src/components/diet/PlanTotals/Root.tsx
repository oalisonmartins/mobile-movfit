import type { ReactNode } from "react"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import type { DietMeal } from "@/types/diet"
import { sumPlannedNutrients } from "@/utils/nutrition/sum-planned-nutrients"
import { Panel } from "../../Panel"
import { PlanTotalsContext } from "./context"

interface RootProps {
  meals: DietMeal[]
  progress: NutritionProgressItem[] | undefined
  children: ReactNode
}

export const Root = ({ meals, progress, children }: RootProps) => {
  return (
    <PlanTotalsContext value={{ planned: sumPlannedNutrients(meals), progress }}>
      <Panel.Root>{children}</Panel.Root>
    </PlanTotalsContext>
  )
}
