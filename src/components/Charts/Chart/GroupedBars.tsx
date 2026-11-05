import Animated, { type SharedValue, useAnimatedProps } from "react-native-reanimated"
import { G, Line, Rect } from "react-native-svg"
import { useTheme } from "@/contexts/theme"
import type { LineSeries } from "../types"
import { useChart } from "./context"

const AnimatedRect = Animated.createAnimatedComponent(Rect)

const BAR_MAX_WIDTH = 14
const BAR_GAP = 2
const GROUP_WIDTH_RATIO = 0.74
const MUTED_BAR_OPACITY = 0.38
const MINIMUM_BAR_LENGTH = 2
const BASELINE_WIDTH = 1.5
const BASELINE_OPACITY = 0.8

interface GroupedBarProps {
  left: number
  width: number
  baseline: number
  valueY: number
  color: string
  isEmphasized: boolean
  mutedOpacity: number
  revealProgress: SharedValue<number>
}

const GroupedBar = ({
  left,
  width,
  baseline,
  valueY,
  color,
  isEmphasized,
  mutedOpacity,
  revealProgress,
}: GroupedBarProps) => {
  const radius = width / 2
  const signedLength = valueY - baseline

  const animatedProps = useAnimatedProps(() => {
    const revealedLength = signedLength * revealProgress.get()
    const height = Math.max(Math.abs(revealedLength), MINIMUM_BAR_LENGTH)
    const y = revealedLength < 0 ? baseline - height : revealedLength > 0 ? baseline : baseline - height / 2

    return { y, height, rx: Math.min(radius, height / 2) }
  })

  return (
    <AnimatedRect
      x={left}
      width={width}
      fill={color}
      fillOpacity={isEmphasized ? 1 : mutedOpacity}
      animatedProps={animatedProps}
    />
  )
}

interface GroupedBarsProps {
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
}: GroupedBarsProps) => {
  const { colors } = useTheme()
  const { labels, layout, activeIndex, revealProgress } = useChart()

  const { bounds } = layout
  const baseline = layout.getY(baselineValue)
  const slotWidth = layout.categoryStep * GROUP_WIDTH_RATIO
  const barWidth = Math.min((slotWidth - BAR_GAP * (series.length - 1)) / series.length, maxBarWidth)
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
