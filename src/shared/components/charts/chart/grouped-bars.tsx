import { G, Line } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { type LineSeries } from "@/shared/components/charts/types"
import {
  BAR_GAP,
  BASELINE_OPACITY,
  BASELINE_WIDTH,
  GROUP_WIDTH_RATIO,
  GROUPED_BARS_BAR_MAX_WIDTH,
  GROUPED_BARS_MUTED_BAR_OPACITY,
} from "@/shared/constants/charts/chart"
import { useChart } from "@/shared/hooks/components/use-chart"
import { GroupedBar } from "./grouped-bar"

interface GroupedBarsProps {
  series: LineSeries[]
  baselineValue?: number
  maxBarWidth?: number
  mutedOpacity?: number
}

export function GroupedBars({
  series,
  baselineValue = 0,
  maxBarWidth = GROUPED_BARS_BAR_MAX_WIDTH,
  mutedOpacity = GROUPED_BARS_MUTED_BAR_OPACITY,
}: GroupedBarsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, activeIndex, revealProgress } = useChart()

  const { bounds } = layout
  const baseline = layout.getY(baselineValue)
  const slotWidth = layout.categoryStep * GROUP_WIDTH_RATIO
  const barWidth = Math.min(
    (slotWidth - BAR_GAP * (series.length - 1)) / series.length,
    maxBarWidth,
  )
  const groupWidth = barWidth * series.length + BAR_GAP * (series.length - 1)
  const emphasizedIndex = activeIndex ?? labels.length - 1

  if (barWidth <= 0) {
    return null
  }

  return (
    <G>
      <Line
        x1={bounds.left}
        x2={bounds.right}
        y1={baseline}
        y2={baseline}
        stroke={colors.chart.axis}
        strokeOpacity={BASELINE_OPACITY}
        strokeWidth={BASELINE_WIDTH}
      />

      {labels.map((label, index) => {
        const groupLeft = layout.getX(index) - groupWidth / 2

        return (
          <G key={label}>
            {series.map((item, seriesIndex) => {
              const value = item.values[index]

              if (value === null || value === undefined) {
                return null
              }

              return (
                <GroupedBar
                  key={item.key}
                  left={groupLeft + seriesIndex * (barWidth + BAR_GAP)}
                  width={barWidth}
                  baseline={baseline}
                  valueY={layout.getY(value)}
                  color={item.color}
                  isEmphasized={index === emphasizedIndex}
                  mutedOpacity={mutedOpacity}
                  revealProgress={revealProgress}
                />
              )
            })}
          </G>
        )
      })}
    </G>
  )
}
