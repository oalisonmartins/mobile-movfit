import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { sizes, spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Panel = ({ children }: Props) => {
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
