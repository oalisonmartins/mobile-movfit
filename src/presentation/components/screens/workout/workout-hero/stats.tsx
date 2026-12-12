import type { ReactNode } from "react"
import { View } from "react-native"

interface StatsProps {
  children: ReactNode
}

export const Stats = ({ children }: StatsProps) => (
  <View style={{ flexDirection: "row" }}>{children}</View>
)
