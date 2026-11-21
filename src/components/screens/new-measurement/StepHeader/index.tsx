import { X } from "lucide-react-native"
import { StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { IconButton } from "@/components/common/Button"
import { radii, sizes, spacing } from "@/constants/theme"
import { NEW_MEASUREMENT_COPY } from "@/copies/screens/new-measurement"

const STEP_HEIGHT = 4

type Step = {
  site: string
  isReached: boolean
}

type Props = {
  steps: Step[]
  onClose: () => void
}

export const StepHeader = ({ steps, onClose }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const reachedCount = steps.filter(step => step.isReached).length

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + spacing[3],
          backgroundColor: colors.surface.background,
        },
      ]}
    >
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
        {steps.map(step => (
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
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    paddingLeft: spacing[2],
    paddingRight: spacing[4],
    paddingBottom: spacing[1],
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
})
