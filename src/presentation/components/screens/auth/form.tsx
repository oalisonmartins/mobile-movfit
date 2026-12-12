import type { ReactNode } from "react"
import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"

interface FormProps {
  children: ReactNode
}

export const Form = ({ children }: FormProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return <View style={{ gap: spacing[4] }}>{children}</View>
}
