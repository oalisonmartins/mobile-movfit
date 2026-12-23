import { useState } from "react"
import { LayoutChangeEvent, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { FormatValue } from "@/shared/components/charts/types"
import { Text } from "@/shared/components/text"
import { DOT_SIZE } from "@/shared/constants/charts/chart"
import { createValueFormatter } from "@/shared/helpers/charts/create-value-formatter"
import { useChart } from "@/shared/hooks/components/use-chart"
import { radii, spacing } from "@/shared/theme"

export interface TooltipSeries {
  label: string
  color: string
  values: (number | null)[]
}

interface TooltipProps {
  series: TooltipSeries[]
  formatValue: FormatValue
}

export function Tooltip({ series, formatValue }: TooltipProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { labels, layout, width, activeIndex } = useChart()

  const [tooltipWidth, setTooltipWidth] = useState(0)

  if (activeIndex === null) {
    return null
  }

  const { tooltip } = colors.chart
  const formatTooltipValue = createValueFormatter(formatValue)
  const centeredLeft = layout.getX(activeIndex) - tooltipWidth / 2
  const left = Math.min(
    Math.max(centeredLeft, 0),
    Math.max(width - tooltipWidth, 0),
  )
  const isSingleSeries = series.length === 1

  function measureTooltip(event: LayoutChangeEvent) {
    setTooltipWidth(event.nativeEvent.layout.width)
  }

  return (
    <View
      pointerEvents="none"
      onLayout={measureTooltip}
      accessibilityLiveRegion="polite"
      style={[
        styles.container,
        isSingleSeries ? styles.singleSeries : styles.multipleSeries,
        {
          left,
          opacity: tooltipWidth > 0 ? 1 : 0,
          backgroundColor: tooltip.background,
          borderColor: tooltip.border,
        },
      ]}
    >
      {isSingleSeries ? (
        <>
          <Text variant="label" color={tooltip.title}>
            {formatTooltipValue(series[0].values[activeIndex])}
          </Text>

          <Text variant="caption" color={tooltip.text}>
            {labels[activeIndex]}
          </Text>
        </>
      ) : (
        <>
          <Text variant="caption" color={tooltip.text}>
            {labels[activeIndex]}
          </Text>

          {series.map(item => {
            return (
              <View key={item.label} style={styles.row}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />

                <Text
                  variant="caption"
                  color={tooltip.text}
                  style={styles.label}
                >
                  {item.label}
                </Text>

                <Text variant="captionStrong" color={tooltip.title}>
                  {formatTooltipValue(item.values[activeIndex])}
                </Text>
              </View>
            )
          })}
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    borderWidth: 1,
  },
  singleSeries: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing[1.5],
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[2.5],
    borderRadius: radii.full,
  },
  multipleSeries: {
    gap: spacing[1],
    paddingVertical: spacing[1.5],
    paddingHorizontal: spacing[2.5],
    borderRadius: radii.lg,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1.5],
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
  label: {
    flexGrow: 1,
    marginRight: spacing[3],
  },
})
