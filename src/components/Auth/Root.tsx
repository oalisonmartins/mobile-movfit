import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useTheme } from "@/contexts/theme"

interface RootProps {
  keyboardBottomOffset?: number
  children: ReactNode
}

export const Root = ({ keyboardBottomOffset, children }: RootProps) => {
  const { colors, sizes, spacing } = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <View style={[styles.container, { backgroundColor: colors.surface.background }]}>
      <KeyboardAwareScrollView
        bottomOffset={keyboardBottomOffset ?? sizes.input.height / 2 + spacing[4]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[2], gap: spacing[6] }]}
      >
        {children}
      </KeyboardAwareScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: "hidden",
  },
  content: {
    flexGrow: 1,
  },
})
