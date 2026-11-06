import { type ReactNode, useState } from "react"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"
import { MeasurementComparisonContext } from "./context"
import type { MeasurementComparisonSeries } from "./types"

interface RootProps {
  dates: string[]
  series: MeasurementComparisonSeries[]
  children: ReactNode
}

export const Root = ({ dates, series, children }: RootProps) => {
  const { spacing } = useTheme()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const emphasizedIndex = activeIndex !== null && activeIndex < dates.length ? activeIndex : dates.length - 1

  return (
    <MeasurementComparisonContext value={{ dates, series, activeIndex, emphasizedIndex, selectIndex: setActiveIndex }}>
      <View style={{ gap: spacing[3] }}>{children}</View>
    </MeasurementComparisonContext>
  )
}
