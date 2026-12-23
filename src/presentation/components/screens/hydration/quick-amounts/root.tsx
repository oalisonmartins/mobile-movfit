import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
}

export function Root({ children }: RootProps) {
  return <View style={styles.container}>{children}</View>
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2.5],
  },
})
