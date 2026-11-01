import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useTheme } from "@/contexts/theme"

interface ActionsProps {
  children: ReactNode
}

export const Actions = ({ children }: ActionsProps) => {
  const { colors, radii, spacing } = useTheme()
  const actions = colors.topbar.actions

  return (
    <View
      style={[
        styles.container,
        {
          padding: spacing[0.5],
          borderRadius: radii.full,
          borderColor: actions.border,
          backgroundColor: actions.background,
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
    borderWidth: 1,
  },
})
