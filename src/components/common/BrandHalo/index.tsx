import { useId } from "react"
import { StyleSheet, View } from "react-native"
import Svg, { Defs, RadialGradient, Rect, Stop } from "react-native-svg"
import { useUnistyles } from "react-native-unistyles"

const HALO_HEIGHT = 460
const HALO_OVERFLOW = 40
const HALO_OPACITY = 0.34

export const BrandHalo = () => {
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
