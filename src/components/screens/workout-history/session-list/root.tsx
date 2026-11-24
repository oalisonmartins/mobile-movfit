import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/components/shared/text"
import { radii, spacing } from "@/constants/theme"

interface RootProps {
  children: ReactNode
  title: string
}

export const Root = ({ children, title }: RootProps) => {
  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="muted"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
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
    borderRadius: radii["2xl"],
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[4],
    backgroundColor: theme.colors.surface.card,
  },
}))
