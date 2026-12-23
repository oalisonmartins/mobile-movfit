import { createContext } from "react"
import type { MeasurementComparisonSeries } from "./types"

interface MeasurementComparisonContextValue {
  dates: string[]
  series: MeasurementComparisonSeries[]
  activeIndex: number | null
  emphasizedIndex: number
  selectIndex: (index: number | null) => void
}

export const MeasurementComparisonContext =
  createContext<MeasurementComparisonContextValue | null>(null)
