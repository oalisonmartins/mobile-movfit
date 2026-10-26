import { View } from "react-native"
import { Text } from "@/components/Text"
import { useTheme } from "@/contexts/theme"

type HeaderProps = {
  step?: number
  total?: number
  title: string
  description: string
}

export const Header = ({ step, total, title, description }: HeaderProps) => {
  const { spacing } = useTheme()

  return (
    <View style={{ gap: spacing[1.5] }}>
      {step && (
        <Text variant="eyebrow" tone="brand">
          Passo {step} de {total}
        </Text>
      )}

      <Text variant="pageTitle" accessibilityRole="header">
        {title}
      </Text>

      <Text tone="muted">{description}</Text>
    </View>
  )
}
