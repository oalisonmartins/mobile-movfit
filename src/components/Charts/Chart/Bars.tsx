import Animated, { SharedValue, useAnimatedProps } from "react-native-reanimated"
import { G, Rect, Text } from "react-native-svg"
import { fonts } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { FormatValue } from "../types"
import { useChart } from "./context"

const AnimatedRect = Animated.createAnimatedComponent(Rect)
const AnimatedG = Animated.createAnimatedComponent(G)

const BAR_MAX_WIDTH = 20
const BAR_WIDTH_RATIO = 0.5
const TRACK_OPACITY = 0.1
const MUTED_BAR_OPACITY = 0.45
const VALUE_LABEL_FONT_SIZE = 11
const VALUE_LABEL_OFFSET = 6

interface BarProps {
  centerX: number
  width: number
  top: number
  baseline: number
  barHeight: number
  color: string
  isEmphasized: boolean
  hasTrack: boolean
  mutedOpacity: number
  revealProgress: SharedValue<number>
}

const Bar = ({
  centerX,
  width,
  top,
  baseline,
  barHeight,
  color,
  isEmphasized,
  hasTrack,
  mutedOpacity,
  revealProgress,
}: BarProps) => {
  const radius = width / 2

  const animatedProps = useAnimatedProps(() => {
    const revealedHeight = barHeight * revealProgress.get()

    return {
      y: baseline - revealedHeight,
      height: revealedHeight,
      rx: Math.min(radius, revealedHeight / 2),
    }
  })

  return (
    <G>
      {hasTrack ? (
        <Rect
          x={centerX - radius}
          y={top}
          width={width}
          height={baseline - top}
          rx={radius}
          fill={color}
          fillOpacity={TRACK_OPACITY}
        />
      ) : null}
      <AnimatedRect
        x={centerX - radius}
        width={width}
        fill={color}
        fillOpacity={isEmphasized ? 1 : mutedOpacity}
        animatedProps={animatedProps}
      />
    </G>
  )
}

interface BarsProps {
  values: number[]
  color?: string
  goal?: number
  hasTrack?: boolean
  mutedOpacity?: number
  maxBarWidth?: number
  formatValue?: FormatValue
  labelsOnlyEmphasized?: boolean
}

export const Bars = ({
  values,
  color,
  goal,
  hasTrack = true,
  mutedOpacity = MUTED_BAR_OPACITY,
  maxBarWidth = BAR_MAX_WIDTH,
  formatValue,
  labelsOnlyEmphasized = false,
}: BarsProps) => {
  const { colors } = useTheme()
  const { labels, layout, activeIndex, revealProgress } = useChart()

  const { bounds } = layout
  const barWidth = Math.min(layout.categoryStep * BAR_WIDTH_RATIO, maxBarWidth)
  const emphasizedIndex = activeIndex ?? values.length - 1
  const labelAnimatedProps = useAnimatedProps(() => ({
    opacity: revealProgress.get(),
  }))

  const isValueLabelVisible = (index: number) => !labelsOnlyEmphasized || index === emphasizedIndex
  const isGoalReached = (value: number) => goal !== undefined && goal > 0 && value >= goal

  return (
    <G>
      {values.map((value, index) => (
        <Bar
          key={labels[index]}
          centerX={layout.getX(index)}
          width={barWidth}
          top={bounds.top}
          baseline={bounds.bottom}
          barHeight={bounds.bottom - layout.getY(value)}
          color={isGoalReached(value) ? colors.chart.bar.goalReached : (color ?? colors.chart.bar.default)}
          isEmphasized={index === emphasizedIndex}
          hasTrack={hasTrack}
          mutedOpacity={mutedOpacity}
          revealProgress={revealProgress}
        />
      ))}
      {formatValue ? (
        <AnimatedG animatedProps={labelAnimatedProps}>
          {values.map((value, index) =>
            isValueLabelVisible(index) ? (
              <Text
                key={labels[index]}
                x={layout.getX(index)}
                y={layout.getY(value) - VALUE_LABEL_OFFSET}
                fill={index === emphasizedIndex ? colors.text.primary : colors.text.muted}
                fontSize={VALUE_LABEL_FONT_SIZE}
                fontFamily={index === emphasizedIndex ? fonts.bold : fonts.medium}
                textAnchor="middle"
              >
                {formatValue(value)}
              </Text>
            ) : null,
          )}
        </AnimatedG>
      ) : null}
    </G>
  )
}
