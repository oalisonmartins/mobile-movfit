import { arc, pie } from "d3-shape"
import { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Circle, G, Path } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"

const PAD_ANGLE_IN_RADIANS = (2 * Math.PI) / 180
const CORNER_RADIUS = 4

export interface DonutSlice {
  name: string
  value: number
  color: string
}

type Props = {
  data: DonutSlice[]
  accessibilityLabel: string
  children?: ReactNode
}

const buildPie = pie<DonutSlice>()
  .value(slice => slice.value)
  .sort(null)
  .padAngle(PAD_ANGLE_IN_RADIANS)

export const DonutChart = ({ data, accessibilityLabel, children }: Props) => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const { diameter, stroke } = sizes.ring.medium
  const radius = diameter / 2

  const visibleSlices = data.filter(slice => slice.value > 0)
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
            {arcs.map(slice => (
              <Path
                key={slice.data.name}
                d={buildArcPath(slice) ?? ""}
                fill={slice.data.color}
              />
            ))}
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
