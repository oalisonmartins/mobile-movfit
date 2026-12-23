import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { HYDRATION_COPY } from "@/presentation/copies/screens/hydration"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
}

export function Root({ children }: RootProps) {
  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="muted"
        accessibilityRole="header"
        style={styles.title}
      >
        {HYDRATION_COPY.today}
      </Text>

      <View style={styles.card}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: spacing[2],
    },
    title: {
      paddingHorizontal: spacing[1],
    },
    card: {
      borderRadius: radii.card,
      paddingVertical: spacing[0.5],
      paddingHorizontal: spacing[4],
      backgroundColor: theme.colors.hydration.timeline.background,
    },
  }
})
