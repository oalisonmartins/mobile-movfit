import type { ReactNode } from "react"
import { View } from "react-native"

type Props = {
  children: ReactNode
}

export const Illustration = ({ children }: Props) => {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {children}
    </View>
  )
}
