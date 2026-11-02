import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => {
  const { spacing } = useTheme()

  return (
    <View accessibilityRole="tablist" style={[styles.container, { gap: spacing[1.5] }]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
})
