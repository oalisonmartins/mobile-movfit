import { Sparkles } from "lucide-react-native"
import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { TITLE_ICON_SIZE } from "@/presentation/constants/diet-editor/meal-block"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  title: string
  description: string
  children: ReactNode
}

export function Root({ title, description, children }: RootProps) {
  const {
    theme: { colors },
  } = useUnistyles()

  return (
    <View style={styles.card}>
      <View style={styles.guidance} accessibilityLiveRegion="polite">
        <View style={styles.title}>
          <Sparkles size={TITLE_ICON_SIZE} color={colors.text.muted} />
          <Text variant="bodyStrong" accessibilityRole="header">
            {title}
          </Text>
        </View>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      gap: spacing[1.5],
      padding: spacing[3],
      borderRadius: radii["2xl"],
      backgroundColor: theme.colors.surface.card,
    },
    guidance: {
      gap: spacing[0.5],
    },
    title: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[1.5],
    },
  }
})
