import type { ReactNode } from "react"
import { View } from "react-native"

type Props = {
  children: ReactNode
}

export const Stats = ({ children }: Props) => (
  <View style={{ flexDirection: "row" }}>{children}</View>
)
