import type { ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { spacing } from "@/shared/theme"

interface AuthFooterProps {
  children: ReactNode
}

export function AuthFooter({ children }: AuthFooterProps) {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom + spacing[6] }]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      gap: theme.spacing[1],
      paddingHorizontal: theme.sizes.screen.paddingX,
    },
  }
})
