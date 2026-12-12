import type { ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"

interface PanelProps {
  children: ReactNode
}

export const Panel = ({ children }: PanelProps) => {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, spacing[4]) + spacing[3] },
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    gap: spacing[5],
    paddingHorizontal: sizes.screen.paddingX,
  },
})
