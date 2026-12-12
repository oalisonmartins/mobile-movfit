import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => (
  <View style={styles.container}>{children}</View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2.5],
  },
})
