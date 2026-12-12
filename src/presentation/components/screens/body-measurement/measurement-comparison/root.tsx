import { type ReactNode, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MeasurementComparisonContext } from "./context"
import type { MeasurementComparisonSeries } from "./types"

interface RootProps {
  children: ReactNode
  dates: string[]
  series: MeasurementComparisonSeries[]
}

export const Root = ({ children, dates, series }: RootProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const emphasizedIndex =
    activeIndex !== null && activeIndex < dates.length
      ? activeIndex
      : dates.length - 1

  return (
    <MeasurementComparisonContext
      value={{
        dates,
        series,
        activeIndex,
        emphasizedIndex,
        selectIndex: setActiveIndex,
      }}
    >
      <View style={{ gap: spacing[3] }}>{children}</View>
    </MeasurementComparisonContext>
  )
}
