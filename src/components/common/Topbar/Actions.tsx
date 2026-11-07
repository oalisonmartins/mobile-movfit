import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Actions = ({ children }: Props) => {
  const {
    theme: { colors, radii, spacing },
  } = useUnistyles()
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
