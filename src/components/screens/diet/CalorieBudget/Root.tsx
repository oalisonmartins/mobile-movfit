import type { ReactNode } from "react"
import { Panel } from "@/components/common/Panel"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { CalorieBudgetContext } from "./context"

type Props = {
  progress: NutritionProgressItem[] | undefined
  children: ReactNode
}

export const Root = ({ progress, children }: Props) => (
  <CalorieBudgetContext.Provider value={{ progress }}>
    <Panel.Root>{children}</Panel.Root>
  </CalorieBudgetContext.Provider>
)
