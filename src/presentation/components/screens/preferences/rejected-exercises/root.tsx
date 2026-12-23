import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  title: string
  description: string
  children: ReactNode
}

export function Root({ title, description, children }: RootProps) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text variant="label" tone="secondary" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="caption" tone="muted">
          {description}
        </Text>
      </View>
      <View style={styles.card}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    section: {
      gap: spacing[2.5],
    },
    header: {
      gap: spacing[0.5],
      paddingHorizontal: spacing[1],
    },
    card: {
      paddingHorizontal: spacing[3],
      paddingVertical: spacing[1],
      borderRadius: radii["2xl"],
      backgroundColor: theme.colors.surface.card,
    },
  }
})
