import { createContext, useContext } from "react"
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

export const useMeasurementComparison = () => {
  const context = useContext(MeasurementComparisonContext)

  if (!context) {
    throw new Error(
      "useMeasurementComparison must be used within MeasurementComparison.Root",
    )
  }

  return context
}
