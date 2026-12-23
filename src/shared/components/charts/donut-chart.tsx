import { arc, pie } from "d3-shape"
import { ReactNode } from "react"
import { View } from "react-native"
import Svg, { Circle, G, Path } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  CORNER_RADIUS,
  PAD_ANGLE_IN_RADIANS,
} from "@/shared/constants/charts/donut-chart"

export interface DonutSlice {
  name: string
  value: number
  color: string
}

interface DonutChartProps {
  children?: ReactNode
  data: DonutSlice[]
  accessibilityLabel: string
}

const buildPie = pie<DonutSlice>()
  .value(slice => {
    return slice.value
  })
  .sort(null)
  .padAngle(PAD_ANGLE_IN_RADIANS)

export function DonutChart({
  children,
  data,
  accessibilityLabel,
}: DonutChartProps) {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const { diameter, stroke } = sizes.ring.medium
  const radius = diameter / 2

  const visibleSlices = data.filter(slice => {
    return slice.value > 0
  })
  const arcs = buildPie(visibleSlices)
  const buildArcPath = arc<(typeof arcs)[number]>()
    .innerRadius(radius - stroke)
    .outerRadius(radius)
    .cornerRadius(CORNER_RADIUS)

  return (
    <View
      style={{ width: diameter, height: diameter }}
      accessible
      accessibilityLabel={accessibilityLabel}
    >
      <Svg width={diameter} height={diameter}>
        {arcs.length === 0 ? (
          <Circle
            cx={radius}
            cy={radius}
            r={radius - stroke / 2}
            fill="none"
            stroke={colors.progress.ring.track}
            strokeWidth={stroke}
          />
        ) : (
          <G x={radius} y={radius}>
            {arcs.map(slice => {
              return (
                <Path
                  key={slice.data.name}
                  d={buildArcPath(slice) ?? ""}
                  fill={slice.data.color}
                />
              )
            })}
          </G>
        )}
      </Svg>

      <View pointerEvents="none" style={styles.content}>
        {children}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  content: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
  },
})
