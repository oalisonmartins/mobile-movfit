import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

type Props = {
  children: ReactNode
}

export const Form = ({ children }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return <View style={{ gap: spacing[4] }}>{children}</View>
}
