import { createContext, use } from "react"

type StatCardContextData = {
  isPressable: boolean
}

export const StatCardContext = createContext<StatCardContextData | null>(null)

export const useStatCard = () => {
  const context = use(StatCardContext)

  if (!context) {
    throw new Error(
      "Os componentes do StatCard devem ser usados dentro de <StatCard.Root>.",
    )
  }

  return context
}
