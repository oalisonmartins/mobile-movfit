import type { ReactNode } from "react"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"

type Props = {
  children: ReactNode
}

export const Form = ({ children }: Props) => {
  const { spacing } = useTheme()

  return <View style={{ gap: spacing[4] }}>{children}</View>
}
