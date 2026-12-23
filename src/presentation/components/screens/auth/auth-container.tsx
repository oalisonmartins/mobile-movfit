import { View } from "react-native"
import { KeyboardAwareScrollView } from "react-native-keyboard-controller"
import { EdgeInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"

interface AuthContainerProps {
  insets: EdgeInsets
  keyboardBottomOffset?: number
  children: React.ReactNode
}

export function AuthContainer({
  children,
  insets,
  keyboardBottomOffset,
}: AuthContainerProps) {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()

  const bottomOffset =
    keyboardBottomOffset ?? sizes.input.height / 2 + spacing[4]

  const style = {
    paddingTop: insets.top + spacing[3],
    gap: spacing[5],
  }

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        bottomOffset={bottomOffset}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, style]}
      >
        {children}
      </KeyboardAwareScrollView>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flex: 1,
      overflow: "hidden",
      backgroundColor: theme.colors.surface.background,
    },
    content: {
      flexGrow: 1,
    },
  }
})
