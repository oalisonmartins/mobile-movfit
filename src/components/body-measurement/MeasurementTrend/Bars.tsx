import * as Haptics from "expo-haptics"
import { Chart } from "@/components/Charts"
import { formatCm } from "@/utils/numbers/format-cm"
import { useMeasurementTrend } from "./context"

const CHART_HEIGHT = 84
const BAR_MAX_WIDTH = 20
const PAST_BAR_OPACITY = 0.35

export const Bars = () => {
  const { label, color, dates, values, activeIndex, selectIndex } = useMeasurementTrend()

  const changeIndex = (index: number | null) => {
    Haptics.selectionAsync()
    selectIndex(index)
  }

  return (
    <Chart.Root
      height={CHART_HEIGHT}
      labels={dates}
      values={values}
      scale="padded"
      hasBoundaryGap
      activeIndex={activeIndex}
      onActiveIndexChange={changeIndex}
      accessibilityLabel={`${label}: ${dates.map((date, index) => `${formatCm(values[index])} em ${date}`).join(", ")}`}
    >
      <Chart.Plot>
        <Chart.XAxis onlyActive />
        <Chart.Bars
          values={values}
          color={color}
          hasTrack={false}
          mutedOpacity={PAST_BAR_OPACITY}
          maxBarWidth={BAR_MAX_WIDTH}
          formatValue={value => formatCm(value)}
          labelsOnlyEmphasized
        />
      </Chart.Plot>
    </Chart.Root>
  )
}
