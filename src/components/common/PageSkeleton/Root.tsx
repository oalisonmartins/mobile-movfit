import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"

type Props = {
  accessibilityLabel: string
  children: ReactNode
}

export const Root = ({ accessibilityLabel, children }: Props) => (
  <View
    accessible
    accessibilityRole="progressbar"
    accessibilityLabel={accessibilityLabel}
    style={styles.container}
  >
    {children}
  </View>
)

const styles = StyleSheet.create({
  container: {
    gap: spacing[4] + spacing[0.5],
  },
})
