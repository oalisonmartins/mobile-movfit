import { G, Line, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { fonts } from "@/constants/theme"
import { useChart } from "./context"

const LABEL_FONT_SIZE = 10
const LABEL_OFFSET = 6
const DOT_PATTERN = "0.1 5"

type Props = {
  value: number
  label?: string
}

export const GoalLine = ({ value, label = "Meta" }: Props) => {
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
