import type { ReactNode } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { radii } from "@/constants/theme"

interface ActionsProps {
  children: ReactNode
}

export const Actions = ({ children }: ActionsProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={[styles.container, { padding: spacing[0.5] }]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.topbar.actions.border,
    backgroundColor: theme.colors.topbar.actions.background,
    borderRadius: radii.full,
  },
}))
