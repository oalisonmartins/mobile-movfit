import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"

type Props = {
  step?: number
  total?: number
  title: string
  description: string
}

export const Header = ({ step, total, title, description }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()

  return (
    <View style={{ gap: spacing[1.5] }}>
      {step && total ? (
        <Text variant="captionStrong" tone="brand">
          Passo {step} de {total}
        </Text>
      ) : null}

      <Text variant="pageTitle" accessibilityRole="header">
        {title}
      </Text>

      <Text variant="bodyLg" tone="muted">
        {description}
      </Text>
    </View>
  )
}
