import { BlurView } from "expo-blur"
import { GlassView } from "expo-glass-effect"
import { ReactNode } from "react"
import { AccessibilityRole, StyleProp, View, ViewStyle } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SUPPORTS_LIQUID_GLASS } from "@/constants/dock"

interface SurfaceProps {
  children: ReactNode
  style?: StyleProp<ViewStyle>
  accessibilityRole?: AccessibilityRole
}

export const Surface = ({
  children,
  style,
  accessibilityRole,
}: SurfaceProps) => {
  const {
    theme: { colors, radii, shadows, scheme },
  } = useUnistyles()

  const surfaceStyle = [
    {
      borderRadius: radii.full,
      borderWidth: 1,
      borderColor: colors.dock.border,
    },
    style,
  ]

  return (
    <View style={[{ borderRadius: radii.full }, shadows.cardHover]}>
      {SUPPORTS_LIQUID_GLASS ? (
        <GlassView
          accessibilityRole={accessibilityRole}
          glassEffectStyle="regular"
          colorScheme={scheme}
          isInteractive
          style={surfaceStyle}
        >
          {children}
        </GlassView>
      ) : (
        <View
          accessibilityRole={accessibilityRole}
          style={[surfaceStyle, styles.clipped]}
        >
          <BlurView
            intensity={30}
            tint={colors.dock.blurTint === "dark" ? "dark" : "light"}
            style={StyleSheet.absoluteFill}
          />

          <View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: colors.dock.background },
            ]}
          />

          {children}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  clipped: {
    overflow: "hidden",
  },
})
