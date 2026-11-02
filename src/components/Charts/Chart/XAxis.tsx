import { G, Text } from "react-native-svg"
import { fonts } from "@/constants/theme"
import { useTheme } from "@/contexts/theme"
import { CHART_AXIS_FONT_SIZE } from "@/utils/charts/build-chart-layout"
import { useChart } from "./context"

interface XAxisProps {
  showAllLabels?: boolean
  onlyActive?: boolean
}

export const XAxis = ({ showAllLabels = false, onlyActive = false }: XAxisProps) => {
  const { colors } = useTheme()
  const { labels, layout, activeIndex } = useChart()

  const isLabelVisible = (index: number) => {
    if (onlyActive) return index === (activeIndex ?? labels.length - 1)

    return showAllLabels || index % layout.categoryLabelInterval === 0
  }

  return (
    <G>
      {labels.map((label, index) =>
        isLabelVisible(index) ? (
          <Text
            key={label}
            x={layout.getX(index)}
            y={layout.categoryLabelY}
            fill={colors.chart.axis}
            fontSize={CHART_AXIS_FONT_SIZE}
            fontFamily={fonts.medium}
            textAnchor="middle"
          >
            {label}
          </Text>
        ) : null,
      )}
    </G>
  )
}
