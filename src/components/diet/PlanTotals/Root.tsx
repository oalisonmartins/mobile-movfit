import type { ReactNode } from "react"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import type { Diet } from "@/types/diet"
import { toPlannedNutrients } from "@/utils/nutrition/to-planned-nutrients"
import { Panel } from "../../Panel"
import { PlanTotalsContext } from "./context"

interface RootProps {
  diet: Diet
  progress: NutritionProgressItem[] | undefined
  children: ReactNode
}

export const Root = ({ diet, progress, children }: RootProps) => {
  return (
    <PlanTotalsContext value={{ planned: toPlannedNutrients(diet), progress }}>
      <Panel.Root>{children}</Panel.Root>
    </PlanTotalsContext>
  )
}
