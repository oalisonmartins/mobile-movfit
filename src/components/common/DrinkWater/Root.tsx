import { ReactNode } from "react"
import { View } from "react-native"
import { spacing } from "@/constants/theme"

type Props = {
  children: ReactNode
}

export const Root = ({ children }: Props) => {
  return (
    <View style={{ flexDirection: "row", gap: spacing[2] }}>{children}</View>
  )
}
