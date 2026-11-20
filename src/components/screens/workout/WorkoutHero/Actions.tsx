import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Actions = ({ children }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[2.5] }}>
      {children}
    </View>
  )
}
