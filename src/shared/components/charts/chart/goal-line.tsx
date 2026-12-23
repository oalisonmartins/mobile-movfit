import { G, Line, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import {
  DOT_PATTERN,
  LABEL_FONT_SIZE,
  LABEL_OFFSET,
} from "@/shared/constants/charts/chart"
import { useChart } from "@/shared/hooks/components/use-chart"
import { fonts } from "@/shared/theme"

interface GoalLineProps {
  value: number
  label?: string
}

export function GoalLine({ value, label = "Meta" }: GoalLineProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { layout } = useChart()
  const { bounds } = layout
  const positionY = layout.getY(value)

  return (
    <G>
      <Line
        x1={bounds.left}
        x2={bounds.right}
        y1={positionY}
        y2={positionY}
        stroke={colors.chart.bar.goalLine}
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={DOT_PATTERN}
      />

      <Text
        x={bounds.left}
        y={positionY - LABEL_OFFSET}
        fill={colors.chart.bar.goalLabel}
        fontSize={LABEL_FONT_SIZE}
        fontFamily={fonts.bold}
      >
        {label}
      </Text>
    </G>
  )
}
