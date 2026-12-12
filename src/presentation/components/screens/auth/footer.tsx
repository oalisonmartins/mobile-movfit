import type { ReactNode } from "react"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet } from "react-native-unistyles"
import { sizes, spacing } from "@/constants/theme"

interface FooterProps {
  children: ReactNode
}

export const Footer = ({ children }: FooterProps) => {
  const insets = useSafeAreaInsets()

  return (
    <View
      style={[styles.container, { paddingBottom: insets.bottom + spacing[6] }]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1],
    paddingHorizontal: sizes.screen.paddingX,
  },
})
