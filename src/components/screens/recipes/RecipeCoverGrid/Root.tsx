import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => (
  <View style={styles.grid}>{children}</View>
)

const styles = StyleSheet.create({
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: spacing[2.5],
  },
})
