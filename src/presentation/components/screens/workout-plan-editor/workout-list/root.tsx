import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { radii, spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
}

export function Root({ children }: RootProps) {
  return <View style={styles.card}>{children}</View>
}

const styles = StyleSheet.create(theme => {
  return {
    card: {
      borderRadius: radii["2xl"],
      paddingHorizontal: spacing[4],
      backgroundColor: theme.colors.surface.card,
    },
  }
})
