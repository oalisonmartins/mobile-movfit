import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

interface ActionsProps {
  children: ReactNode
}

export const Actions = ({ children }: ActionsProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>
      {children}
    </View>
  )
}
