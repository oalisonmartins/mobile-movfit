import { G, Line, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { GRID_OPACITY } from "@/constants/charts/chart"
import { CHART_AXIS_FONT_SIZE } from "@/constants/charts/layout"
import { fonts } from "@/constants/theme"
import { useChart } from "./context"

export const Grid = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { layout, width } = useChart()
  const { bounds, ticks, getY, formatTick } = layout

  return (
    <G>
      {ticks.map(tick => {
        const positionY = getY(tick)

        return (
          <G key={tick}>
            <Line
              x1={bounds.left}
              x2={bounds.right}
              y1={positionY}
              y2={positionY}
              stroke={colors.chart.grid}
              strokeOpacity={GRID_OPACITY}
              strokeWidth={1}
            />

            <Text
              x={width}
              y={positionY + CHART_AXIS_FONT_SIZE / 3}
              fill={colors.chart.axis}
              fontSize={CHART_AXIS_FONT_SIZE}
              fontFamily={fonts.medium}
              textAnchor="end"
            >
              {formatTick(tick)}
            </Text>
          </G>
        )
      })}
    </G>
  )
}
