import type { ReactNode } from "react"
import { View } from "react-native"

interface IllustrationProps {
  children: ReactNode
}

export function Illustration({ children }: IllustrationProps) {
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {children}
    </View>
  )
}
