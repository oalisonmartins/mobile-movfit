import { View } from "react-native"
import { EdgeInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"

interface AuthPanelProps {
  insets: EdgeInsets
  children: React.ReactNode
}

export function AuthPanel({ insets, children }: AuthPanelProps) {
  const {
    theme: { spacing },
  } = useUnistyles()

  const style = {
    paddingBottom: Math.max(insets.bottom, spacing[4]) + spacing[3],
  }

  return <View style={[styles.panel, style]}>{children}</View>
}

const styles = StyleSheet.create(theme => {
  return {
    panel: {
      flexGrow: 1,
      gap: theme.spacing[5],
      paddingHorizontal: theme.sizes.screen.paddingX,
    },
  }
})
