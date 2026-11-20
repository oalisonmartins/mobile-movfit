import { LinearGradient } from "expo-linear-gradient"
import { StyleSheet } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { withAlpha } from "@/utils/colors/with-alpha"

export const HeaderFade = () => {
  const {
    theme: { colors, sizes },
  } = useUnistyles()
  const fadeColor = colors.surface.background
  const { fade } = colors.topbar

  return (
    <LinearGradient
      pointerEvents="none"
      colors={[
        withAlpha(fadeColor, fade.start),
        withAlpha(fadeColor, fade.middle),
        withAlpha(fadeColor, 0),
      ]}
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
