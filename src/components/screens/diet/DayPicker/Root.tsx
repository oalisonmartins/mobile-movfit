import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"

type Props = {
  accessibilityLabel: string
  children: ReactNode
}

export const Root = ({ accessibilityLabel, children }: Props) => (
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
