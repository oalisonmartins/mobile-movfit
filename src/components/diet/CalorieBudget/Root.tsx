import type { ReactNode } from "react"
import type { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"
import { Panel } from "../../Panel"
import { CalorieBudgetContext } from "./context"

interface RootProps {
  progress: NutritionProgressItem[] | undefined
  children: ReactNode
}

export const Root = ({ progress, children }: RootProps) => (
  <CalorieBudgetContext.Provider value={{ progress }}>
    <Panel.Root>{children}</Panel.Root>
  </CalorieBudgetContext.Provider>
)
