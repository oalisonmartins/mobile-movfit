import { G, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { CHART_AXIS_FONT_SIZE } from "@/shared/constants/charts/layout"
import { useChart } from "@/shared/hooks/components/use-chart"
import { fonts } from "@/shared/theme"

interface XAxisProps {
  hasAllLabels?: boolean
  hasOnlyActiveLabel?: boolean
  hasActiveHighlight?: boolean
}

export function XAxis({
  hasAllLabels = false,
  hasOnlyActiveLabel = false,
  hasActiveHighlight = false,
}: XAxisProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, activeIndex } = useChart()

  const emphasizedIndex = activeIndex ?? labels.length - 1

  function isLabelVisible(index: number) {
    if (hasOnlyActiveLabel) {
      return index === emphasizedIndex
    }

    return hasAllLabels || index % layout.categoryLabelInterval === 0
  }

  function isLabelEmphasized(index: number) {
    return hasActiveHighlight && index === emphasizedIndex
  }

  return (
    <G>
      {labels.map((label, index) => {
        return isLabelVisible(index) ? (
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
        ) : null
      })}
    </G>
  )
}
