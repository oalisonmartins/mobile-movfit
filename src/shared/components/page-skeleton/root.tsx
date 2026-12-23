import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
  accessibilityLabel: string
}

export function Root({ children, accessibilityLabel }: RootProps) {
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={styles.container}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[4] + spacing[0.5],
  },
})
