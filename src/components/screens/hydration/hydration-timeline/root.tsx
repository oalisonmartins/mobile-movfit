import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { radii, spacing } from "@/constants/theme"
import { HYDRATION_COPY } from "@/copies/screens/hydration"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => {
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

const styles = StyleSheet.create(theme => ({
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
}))
