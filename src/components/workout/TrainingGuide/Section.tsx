import type { ReactNode } from "react"
import { View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

interface SectionProps {
  title: string
  description: string
  children?: ReactNode
}

export const Section = ({ title, description, children }: SectionProps) => {
  const { spacing } = useTheme()

  return (
    <View style={{ gap: spacing[2.5] }}>
      <View style={{ gap: spacing[0.5] }}>
        <Text variant="bodyStrong" accessibilityRole="header">
          {title}
        </Text>
        <Text variant="sm" tone="muted">
          {description}
        </Text>
      </View>
      {children}
    </View>
  )
}
