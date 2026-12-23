import type { ReactNode } from "react"
import { View } from "react-native"

interface StatsProps {
  children: ReactNode
}

export function Stats({ children }: StatsProps) {
  return <View style={{ flexDirection: "row" }}>{children}</View>
}
