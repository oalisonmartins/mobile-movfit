import { type ReactNode, useState } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { MeasurementComparisonContext } from "./context"
import type { MeasurementComparisonSeries } from "./types"

type Props = {
  dates: string[]
  series: MeasurementComparisonSeries[]
  children: ReactNode
}

export const Root = ({ dates, series, children }: Props) => {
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
