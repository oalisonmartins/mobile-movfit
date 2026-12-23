import { X } from "lucide-react-native"
import { View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { STEP_HEIGHT } from "@/presentation/constants/new-measurement/step-header"
import { NEW_MEASUREMENT_COPY } from "@/presentation/copies/screens/new-measurement"
import { IconButton } from "@/shared/components/button"
import { radii, sizes, spacing } from "@/shared/theme"

type Step = {
  site: string
  isReached: boolean
}

interface StepHeaderProps {
  steps: Step[]
  onClose: () => void
}

export function StepHeader({ steps, onClose }: StepHeaderProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const reachedCount = steps.filter(step => {
    return step.isReached
  }).length

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing[3] }]}>
      <IconButton
        icon={X}
        tone="ghost"
        iconSize={sizes.icon.lg}
        iconColor={colors.text.primary}
        accessibilityLabel={NEW_MEASUREMENT_COPY.close}
        onPress={onClose}
      />

      <View
        style={styles.steps}
        accessibilityRole="progressbar"
        accessibilityLabel={NEW_MEASUREMENT_COPY.stepsLabel}
        accessibilityValue={{ min: 0, max: steps.length, now: reachedCount }}
      >
        {steps.map(step => {
          return (
            <View
              key={step.site}
              style={[
                styles.step,
                {
                  backgroundColor: step.isReached
                    ? colors.area.progress.accent
                    : colors.progress.track,
                },
              ]}
            />
          )
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "center",
      gap: spacing[2],
      paddingLeft: spacing[2],
      paddingRight: spacing[4],
      paddingBottom: spacing[1],
      backgroundColor: theme.colors.surface.background,
    },
    steps: {
      flex: 1,
      flexDirection: "row",
      gap: spacing[1],
    },
    step: {
      flex: 1,
      height: STEP_HEIGHT,
      borderRadius: radii.full,
    },
  }
})
