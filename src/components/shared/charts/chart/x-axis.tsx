import { G, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { CHART_AXIS_FONT_SIZE } from "@/constants/charts/layout"
import { fonts } from "@/constants/theme"
import { useChart } from "./context"

interface XAxisProps {
  hasAllLabels?: boolean
  hasOnlyActiveLabel?: boolean
  hasActiveHighlight?: boolean
}

export const XAxis = ({
  hasAllLabels = false,
  hasOnlyActiveLabel = false,
  hasActiveHighlight = false,
}: XAxisProps) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, activeIndex } = useChart()

  const emphasizedIndex = activeIndex ?? labels.length - 1

  const isLabelVisible = (index: number) => {
    if (hasOnlyActiveLabel) {
      return index === emphasizedIndex
    }

    return hasAllLabels || index % layout.categoryLabelInterval === 0
  }

  const isLabelEmphasized = (index: number) =>
    hasActiveHighlight && index === emphasizedIndex

  return (
    <G>
      {labels.map((label, index) =>
        isLabelVisible(index) ? (
          <Text
            key={label}
            x={layout.getX(index)}
            y={layout.categoryLabelY}
            fill={
              isLabelEmphasized(index) ? colors.text.primary : colors.chart.axis
            }
            fontSize={CHART_AXIS_FONT_SIZE}
            fontFamily={isLabelEmphasized(index) ? fonts.bold : fonts.medium}
            textAnchor="middle"
          >
            {label}
          </Text>
        ) : null,
      )}
    </G>
  )
}
