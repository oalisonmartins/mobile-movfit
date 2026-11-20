import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View
      accessibilityRole="tablist"
      style={[styles.container, { gap: spacing[1.5] }]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
})
