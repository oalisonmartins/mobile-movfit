import { createContext } from "react"
import type { SharedValue } from "react-native-reanimated"
import type { ChartLayout } from "@/shared/helpers/charts/build-chart-layout/types"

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
