import { LinearGradient } from "expo-linear-gradient"
import { StyleSheet } from "react-native"
import { useTheme } from "@/contexts/theme"
import { withAlpha } from "@/utils/colors/with-alpha"

export const HeaderFade = () => {
  const { colors, sizes } = useTheme()
  const fadeColor = colors.surface.background

  return (
    <LinearGradient
      pointerEvents="none"
      colors={[fadeColor, withAlpha(fadeColor, 0.6), withAlpha(fadeColor, 0)]}
      locations={[0, 0.45, 1]}
      style={[styles.container, { height: sizes.topbar.fadeHeight }]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
  },
})
