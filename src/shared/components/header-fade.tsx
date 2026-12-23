import { LinearGradient } from "expo-linear-gradient"

import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { withAlpha } from "@/shared/helpers/colors/with-alpha"
import { sizes } from "@/shared/theme"

export function HeaderFade() {
  const {
    theme: { colors },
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
      style={styles.container}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    height: sizes.topbar.fadeHeight,
  },
})
