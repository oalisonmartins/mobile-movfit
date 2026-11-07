import type { ReactNode } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  const {
    theme: { sizes, spacing },
  } = useUnistyles()

  return (
    <View
      style={[
        styles.container,
        {
          gap: spacing[3],
          paddingLeft: sizes.topbar.paddingLeft,
          paddingRight: sizes.topbar.paddingRight,
          paddingVertical: sizes.topbar.paddingY,
        },
      ]}
    >
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
})
