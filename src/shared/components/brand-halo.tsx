import { useId } from "react"
import { View } from "react-native"
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  HALO_HEIGHT,
  HALO_OPACITY,
  HALO_OVERFLOW,
} from "@/shared/constants/brand-halo"

export function BrandHalo() {
  const {
    theme: { colors },
  } = useUnistyles()
  const gradientId = `brand-halo-${useId().replace(/[^a-zA-Z0-9]/g, "")}`

  return (
    <View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={styles.container}
    >
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient id={gradientId} cx="50%" cy="45%" r="50%">
            <Stop
              offset={0}
              stopColor={colors.palette.brandGlow}
              stopOpacity={HALO_OPACITY}
            />

            <Stop
              offset={1}
              stopColor={colors.palette.brandGlow}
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
    left: -HALO_OVERFLOW,
    right: -HALO_OVERFLOW,
    top: "50%",
    height: HALO_HEIGHT,
    marginTop: -HALO_HEIGHT / 2,
  },
})
