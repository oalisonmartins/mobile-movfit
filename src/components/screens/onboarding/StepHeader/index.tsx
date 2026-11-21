import { StyleSheet, View } from "react-native"
import { Text } from "@/components/common/Text"
import { spacing } from "@/constants/theme"
import { describeStepPosition, StepCopy } from "@/copies/screens/onboarding"

interface StepHeaderProps {
  step?: number
  total?: number
  copy: StepCopy
}

export const StepHeader = ({ step, total, copy }: StepHeaderProps) => {
  return (
    <View style={styles.container}>
      {step && total ? (
        <Text variant="label" tone="brand">
          {describeStepPosition(step, total)}
        </Text>
      ) : null}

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
