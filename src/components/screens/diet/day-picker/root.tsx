import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"

interface RootProps {
  children: ReactNode
  accessibilityLabel: string
}

export const Root = ({ children, accessibilityLabel }: RootProps) => (
  <View
    accessibilityRole="tablist"
    accessibilityLabel={accessibilityLabel}
    style={styles.container}
  >
    {children}
  </View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
})
