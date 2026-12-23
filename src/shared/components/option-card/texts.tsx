import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/shared/theme"

interface TextsProps {
  children: ReactNode
}

export function Texts({ children }: TextsProps) {
  return <View style={styles.container}>{children}</View>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: spacing[0.5],
  },
})
