import { ReactNode } from "react"
import { View } from "react-native"
import { spacing } from "@/shared/theme"

interface RootProps {
  children: ReactNode
}

export function Root({ children }: RootProps) {
  return (
    <View style={{ flexDirection: "row", gap: spacing[2] }}>{children}</View>
  )
}
