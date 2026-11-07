import type { ReactNode } from "react"
import { Panel } from "@/components/common/Panel"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import type { Diet } from "@/types/diet"
import { toPlannedNutrients } from "@/utils/nutrition/to-planned-nutrients"
import { PlanTotalsContext } from "./context"

type Props = {
  diet: Diet
  progress: NutritionProgressItem[] | undefined
  children: ReactNode
}

export const Root = ({ diet, progress, children }: Props) => {
  return (
    <PlanTotalsContext value={{ planned: toPlannedNutrients(diet), progress }}>
      <Panel.Root>{children}</Panel.Root>
    </PlanTotalsContext>
  )
}
