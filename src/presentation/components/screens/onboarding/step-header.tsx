import { View } from "react-native"
import { StyleSheet } from "react-native-unistyles"
import {
  describeStepPosition,
  StepCopy,
} from "@/presentation/copies/screens/onboarding"
import { Text } from "@/shared/components/text"
import { spacing } from "@/shared/theme"

interface StepHeaderProps {
  step?: number
  total?: number
  copy: StepCopy
}

export function StepHeader({ step, total, copy }: StepHeaderProps) {
  return (
    <View style={styles.container}>
      {!!(step && total) && (
        <Text variant="label" tone="brand">
          {describeStepPosition(step, total)}
        </Text>
      )}

      <Text variant="pageTitle" accessibilityRole="header">
        {copy.title}
      </Text>

      <Text variant="bodyLg" tone="secondary">
        {copy.description}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[1.5],
    paddingHorizontal: spacing[1],
  },
})
