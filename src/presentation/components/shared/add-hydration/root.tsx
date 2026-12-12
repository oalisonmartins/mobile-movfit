import { ReactNode } from "react"
import { View } from "react-native"
import { spacing } from "@/constants/theme"

interface RootProps {
  children: ReactNode
}

export const Root = ({ children }: RootProps) => {
  return (
    <View style={{ flexDirection: "row", gap: spacing[2] }}>{children}</View>
  )
}
