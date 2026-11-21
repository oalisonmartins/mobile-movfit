import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { sizes, spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Footer = ({ children }: Props) => {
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
