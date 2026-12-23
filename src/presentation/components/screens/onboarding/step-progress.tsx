import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { ONBOARDING_QUESTION_STEPS } from "@/application/adapters/onboarding"
import { SEGMENT_HEIGHT } from "@/presentation/constants/onboarding/step-progress"
import { describeStepPosition } from "@/presentation/copies/screens/onboarding"
import { radii, spacing } from "@/shared/theme"

interface StepProgressProps {
  step: number
}

export function StepProgress({ step }: StepProgressProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const total = ONBOARDING_QUESTION_STEPS.length

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel={describeStepPosition(step + 1, total)}
      accessibilityValue={{ min: 1, max: total, now: step + 1 }}
      style={styles.container}
    >
      {ONBOARDING_QUESTION_STEPS.map((questionStep, index) => {
        return (
          <View
            key={questionStep}
            style={[
              styles.segment,
              {
                backgroundColor:
                  index <= step
                    ? colors.onboarding.stepDone
                    : colors.onboarding.stepPending,
              },
            ]}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    gap: spacing[1],
  },
  segment: {
    flex: 1,
    height: SEGMENT_HEIGHT,
    borderRadius: radii.full,
  },
})
