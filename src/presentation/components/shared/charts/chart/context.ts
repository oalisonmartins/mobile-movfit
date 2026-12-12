import { createContext, useContext } from "react"
import type { SharedValue } from "react-native-reanimated"
import type { ChartLayout } from "@/utils/charts/build-chart-layout/types"

interface ChartContextValue {
  labels: string[]
  width: number
  height: number
  layout: ChartLayout
  hasBoundaryGap: boolean
  activeIndex: number | null
  revealProgress: SharedValue<number>
}

export const ChartContext = createContext<ChartContextValue | null>(null)

export const useChart = () => {
  const context = useContext(ChartContext)

  if (!context) {
    throw new Error("useChart must be used within Chart.Root")
  }

  return context
}
