import { StyleSheet, View } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import type { UseWorkoutGenerationReturn } from "@/presentation/hooks/screens/workout/use-workout-generation"
import { ErrorState } from "@/shared/components/feedback"
import { LoadingIndicator } from "@/shared/components/loading-indicator"
import { Text } from "@/shared/components/text"
import { useReduceMotion } from "@/shared/hooks/use-reduce-motion"
import { spacing } from "@/shared/theme"

const INDICATOR_HEIGHT = 120

interface WorkoutGenerationScreenProps extends UseWorkoutGenerationReturn {}

export function WorkoutGenerationScreen({
  errorMessage,
  refresh,
  title,
  description,
  step,
}: WorkoutGenerationScreenProps) {
  const {
    theme: { colors, motion },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const reduceMotion = useReduceMotion()

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.surface.background,
          paddingTop: insets.top + spacing[10],
          paddingBottom: Math.max(insets.bottom, spacing[6]),
        },
      ]}
    >
      {errorMessage ? (
        <ErrorState message={errorMessage} onRetry={refresh} />
      ) : (
        <View style={styles.body}>
          <View style={styles.indicator}>
            <LoadingIndicator />
          </View>
          <View style={styles.texts}>
            <Text
              variant="pageTitle"
              accessibilityRole="header"
              style={styles.centered}
            >
              {title}
            </Text>
            <Text variant="sm" tone="muted" style={styles.centered}>
              {description}
            </Text>
          </View>
          <View style={styles.step} accessibilityLiveRegion="polite">
            <Animated.View
              key={step.key}
              entering={FadeIn.duration(reduceMotion ? 0 : motion.slow)}
              exiting={FadeOut.duration(reduceMotion ? 0 : motion.fast)}
              style={styles.stepTexts}
            >
              <Text variant="bodyStrong" style={styles.centered}>
                {step.label}
              </Text>
              <Text variant="caption" tone="muted" style={styles.centered}>
                {step.progress}
              </Text>
            </Animated.View>
          </View>
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing[6],
  },
  body: {
    flex: 1,
    justifyContent: "center",
    gap: spacing[6],
  },
  indicator: {
    height: INDICATOR_HEIGHT,
  },
  texts: {
    gap: spacing[2],
  },
  step: {
    minHeight: INDICATOR_HEIGHT / 2,
  },
  stepTexts: {
    gap: spacing[1],
  },
  centered: {
    textAlign: "center",
  },
})
