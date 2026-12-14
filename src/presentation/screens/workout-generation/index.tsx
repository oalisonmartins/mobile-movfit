import { StyleSheet, View } from "react-native"
import Animated, { FadeIn, FadeOut } from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { ErrorState } from "@/presentation/components/shared/feedback"
import { LoadingIndicator } from "@/presentation/components/shared/loading-indicator"
import { Text } from "@/presentation/components/shared/text"
import type { WorkoutGenerationState } from "@/presentation/hooks/screens/use-workout-generation"
import { useReduceMotion } from "@/presentation/hooks/use-reduce-motion"

const INDICATOR_HEIGHT = 120

type Props = WorkoutGenerationState

export const WorkoutGenerationScreen = ({
  errorMessage,
  refresh,
  title,
  description,
  step,
}: Props) => {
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
