import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { Text } from "@/shared/components/text"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  title: string
}

export function Root({ children, title }: RootProps) {
  return (
    <View style={styles.container}>
      <Text
        variant="label"
        tone="secondary"
        accessibilityRole="header"
        style={styles.title}
      >
        {title}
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
      paddingLeft: spacing[3.5],
      paddingRight: spacing[3],
      backgroundColor: theme.colors.dietDetail.card,
    },
  }
})
