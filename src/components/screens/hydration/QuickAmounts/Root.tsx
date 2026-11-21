import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => (
  <View style={styles.container}>{children}</View>
)

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: spacing[2.5],
  },
})
