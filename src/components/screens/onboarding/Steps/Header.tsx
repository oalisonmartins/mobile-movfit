import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { StepCopy } from "@/copies/screens/onboarding"

interface HeaderProps {
  step?: number
  total?: number
  copy: StepCopy
}

export const Header = ({ step, total, copy }: HeaderProps) => {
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
        {copy.title}
      </Text>

      <Text variant="bodyLg" tone="muted">
        {copy.description}
      </Text>
    </View>
  )
}
