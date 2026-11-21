import { useId } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"
import type { AreaName } from "@/constants/theme"

const FADE_END_OFFSET = 0.7
const HORIZONTAL_RADIUS = "120%"
const VERTICAL_RADIUS = "100%"

type Props = {
  area: AreaName
}

export const AreaGlow = ({ area }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { glow } = colors.area[area]
  const gradientId = `area-glow-${useId().replace(/[^a-zA-Z0-9]/g, "")}`

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.container, { height: glow.height }]}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient
            id={gradientId}
            cx={glow.centerX}
            cy="0%"
            fx={glow.centerX}
            fy="0%"
            rx={HORIZONTAL_RADIUS}
            ry={VERTICAL_RADIUS}
          >
            <Stop
              offset={0}
              stopColor={glow.color}
              stopOpacity={glow.opacity}
            />
            <Stop
              offset={FADE_END_OFFSET}
              stopColor={glow.color}
              stopOpacity={0}
            />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
      </Svg>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
})
