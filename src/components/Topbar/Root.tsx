import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => {
  const { sizes, spacing } = useTheme()

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[3],
          paddingLeft: sizes.topbar.paddingLeft,
          paddingRight: sizes.topbar.paddingRight,
          paddingVertical: sizes.topbar.paddingY,
        },
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
})
