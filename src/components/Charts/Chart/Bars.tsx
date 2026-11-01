import Animated, { SharedValue, useAnimatedProps } from "react-native-reanimated"
import { G, Rect } from "react-native-svg"
import { useTheme } from "@/contexts/theme"
import { useChart } from "./context"

const AnimatedRect = Animated.createAnimatedComponent(Rect)

const BAR_MAX_WIDTH = 20
const BAR_WIDTH_RATIO = 0.5
const TRACK_OPACITY = 0.1
const MUTED_BAR_OPACITY = 0.45

interface BarProps {
  centerX: number
  width: number
  top: number
  baseline: number
  barHeight: number
  color: string
  isEmphasized: boolean
  revealProgress: SharedValue<number>
}

const Bar = ({ centerX, width, top, baseline, barHeight, color, isEmphasized, revealProgress }: BarProps) => {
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
      <Rect
        x={centerX - radius}
        y={top}
        width={width}
        height={baseline - top}
        rx={radius}
        fill={color}
        fillOpacity={TRACK_OPACITY}
      />
      <AnimatedRect
        x={centerX - radius}
        width={width}
        fill={color}
        fillOpacity={isEmphasized ? 1 : MUTED_BAR_OPACITY}
        animatedProps={animatedProps}
      />
    </G>
  )
}

interface BarsProps {
  values: number[]
  color?: string
  goal?: number
}

export const Bars = ({ values, color, goal }: BarsProps) => {
  const { colors } = useTheme()
  const { labels, layout, activeIndex, revealProgress } = useChart()

  const { bounds } = layout
  const barWidth = Math.min(layout.categoryStep * BAR_WIDTH_RATIO, BAR_MAX_WIDTH)
  const emphasizedIndex = activeIndex ?? values.length - 1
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
          revealProgress={revealProgress}
        />
      ))}
    </G>
  )
}
