import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/constants/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => (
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
