import { createContext, useContext } from "react"

interface MeasurementTrendContextValue {
  label: string
  color: string
  dates: string[]
  values: number[]
  activeIndex: number | null
  emphasizedIndex: number
  selectIndex: (index: number | null) => void
}

export const MeasurementTrendContext = createContext<MeasurementTrendContextValue | null>(null)

export const useMeasurementTrend = () => {
  const context = useContext(MeasurementTrendContext)

  if (!context) {
    throw new Error("useMeasurementTrend must be used within MeasurementTrend.Root")
  }

  return context
}
