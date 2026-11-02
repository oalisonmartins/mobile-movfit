import type { ReactNode } from "react"
import { View } from "react-native"
import { useTheme } from "@/contexts/theme"

interface FormProps {
  children: ReactNode
}

export const Form = ({ children }: FormProps) => {
  const { spacing } = useTheme()

  return <View style={{ gap: spacing[4] }}>{children}</View>
}
