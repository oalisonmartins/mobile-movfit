import { G, Line } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { type LineSeries } from "../types"
import { useChart } from "./context"
import { GroupedBar } from "./GroupedBar"

const BAR_MAX_WIDTH = 14

const BAR_GAP = 2

const GROUP_WIDTH_RATIO = 0.74

const MUTED_BAR_OPACITY = 0.38

const BASELINE_WIDTH = 1.5

const BASELINE_OPACITY = 0.8

type Props = {
  series: LineSeries[]
  baselineValue?: number
  maxBarWidth?: number
  mutedOpacity?: number
}

export const GroupedBars = ({
  series,
  baselineValue = 0,
  maxBarWidth = BAR_MAX_WIDTH,
  mutedOpacity = MUTED_BAR_OPACITY,
}: Props) => {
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
