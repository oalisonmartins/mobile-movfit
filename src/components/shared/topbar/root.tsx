import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { sizes } from "@/constants/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return <View style={[styles.container, { gap: spacing[3] }]}>{children}</View>
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingLeft: sizes.topbar.paddingLeft,
    paddingRight: sizes.topbar.paddingRight,
    paddingVertical: sizes.topbar.paddingY,
  },
})
