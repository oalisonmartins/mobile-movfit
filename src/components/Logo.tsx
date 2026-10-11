import { LinearGradient } from "expo-linear-gradient"
import { View } from "react-native"

import { useTheme } from "@/theme/ThemeProvider"
import { Text } from "./Text"

/** Logo Movfit — losango com gradiente da marca + wordmark */
export function Logo({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const { colors, gradients, shadows, radii, spacing, fontSize } = useTheme()
  return (
    <View
      style={{ flexDirection: "row", alignItems: "center", gap: spacing[2.5] + 1 }}
      accessible
      accessibilityRole="image"
      accessibilityLabel="Movfit"
    >
      <View style={[{ borderRadius: radii.xs, transform: [{ rotate: "12deg" }] }, shadows.glow]}>
        <LinearGradient
          colors={gradients.brand}
          start={gradients.brandAngle.start}
          end={gradients.brandAngle.end}
          style={{ width: 30, height: 30, borderRadius: radii.xs }}
        />
      </View>
      <Text
        variant="sectionTitle"
        color={tone === "light" ? colors.auth.logoText : colors.text.primary}
        style={{ fontSize: fontSize.xl + 1, letterSpacing: -0.4 }}
      >
        Movfit
      </Text>
    </View>
  )
}
