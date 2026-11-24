import type { ReactNode } from "react"
import { View } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"

interface RootProps {
  children: ReactNode
  keyboardBottomOffset?: number
}

export const Root = ({ children, keyboardBottomOffset }: RootProps) => {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()
  const insets = useSafeAreaInsets()

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        bottomOffset={
          keyboardBottomOffset ?? sizes.input.height / 2 + spacing[4]
        }
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + spacing[3], gap: spacing[5] },
        ]}
      >
        {children}
      </KeyboardAwareScrollView>
    </View>
  )
}

const styles = StyleSheet.create(theme => ({
  container: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: theme.colors.surface.background,
  },
  content: {
    flexGrow: 1,
  },
}))
