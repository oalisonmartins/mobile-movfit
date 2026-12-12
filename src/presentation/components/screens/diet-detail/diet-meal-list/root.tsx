import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { radii, spacing } from "@/constants/theme"
import { Text } from "@/presentation/components/shared/text"

interface RootProps {
  children: ReactNode
  title: string
}

export const Root = ({ children, title }: RootProps) => {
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

const styles = StyleSheet.create(theme => ({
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
}))
