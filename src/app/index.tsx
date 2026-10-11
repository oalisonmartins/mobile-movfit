import { View } from "react-native"

import { Logo } from "@/components/Logo"
import { useTheme } from "@/theme/ThemeProvider"

export default function Index() {
  const { colors } = useTheme()
  return (
    <View
      style={{ flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.surface.background }}
    >
      <Logo />
    </View>
  )
}
