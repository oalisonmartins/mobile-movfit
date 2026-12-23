import { G } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import {
  BAR_MAX_WIDTH,
  BAR_WIDTH_RATIO,
  MUTED_BAR_OPACITY,
} from "@/shared/constants/charts/chart"
import { useChart } from "@/shared/hooks/components/use-chart"
import { Bar } from "./bar"

interface BarsProps {
  values: number[]
  color?: string
  goal?: number
  mutedOpacity?: number
  maxBarWidth?: number
}

export function Bars({
  values,
  color,
  goal,
  mutedOpacity = MUTED_BAR_OPACITY,
  maxBarWidth = BAR_MAX_WIDTH,
}: BarsProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, activeIndex, revealProgress } = useChart()

  const { bounds } = layout
  const barWidth = Math.min(layout.categoryStep * BAR_WIDTH_RATIO, maxBarWidth)
  const emphasizedIndex = activeIndex ?? values.length - 1

  function isGoalReached(value: number) {
    return goal !== undefined && goal > 0 && value >= goal
  }

  return (
    <G>
      {values.map((value, index) => {
        return (
          <Bar
            key={labels[index]}
            centerX={layout.getX(index)}
            width={barWidth}
            baseline={bounds.bottom}
            barHeight={bounds.bottom - layout.getY(value)}
            color={
              isGoalReached(value)
                ? colors.chart.bar.goalReached
                : (color ?? colors.chart.bar.default)
            }
            isEmphasized={index === emphasizedIndex}
            mutedOpacity={mutedOpacity}
            revealProgress={revealProgress}
          />
        )
      })}
    </G>
  )
}
