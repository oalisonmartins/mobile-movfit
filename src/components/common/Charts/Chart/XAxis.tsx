import { G, Text } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import { fonts } from "@/constants/theme"
import { CHART_AXIS_FONT_SIZE } from "@/utils/charts/build-chart-layout"
import { useChart } from "./context"

type Props = {
  showAllLabels?: boolean
  onlyActive?: boolean
  highlightActive?: boolean
}

export const XAxis = ({
  showAllLabels = false,
  onlyActive = false,
  highlightActive = false,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, activeIndex } = useChart()

  const emphasizedIndex = activeIndex ?? labels.length - 1

  const isLabelVisible = (index: number) => {
    if (onlyActive) return index === emphasizedIndex

    return showAllLabels || index % layout.categoryLabelInterval === 0
  }

  const isLabelEmphasized = (index: number) =>
    highlightActive && index === emphasizedIndex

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
