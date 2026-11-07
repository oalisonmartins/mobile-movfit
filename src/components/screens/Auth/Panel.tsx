import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Panel = ({ children }: Props) => {
  const {
    theme: { colors, radii, sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[6],
          paddingTop: spacing[6],
          paddingHorizontal: sizes.screen.paddingX,
          paddingBottom: Math.max(insets.bottom, spacing[4]),
          borderTopLeftRadius: radii["4xl"],
          borderTopRightRadius: radii["4xl"],
          borderWidth: 1,
          borderBottomWidth: 0,
          borderColor: colors.auth.panel.border,
          backgroundColor: colors.auth.panel.background,
        },
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
})
