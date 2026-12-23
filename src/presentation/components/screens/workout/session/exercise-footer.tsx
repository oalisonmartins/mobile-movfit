import { ChevronLeft, ChevronRight, Flag } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import { DISABLED_OPACITY } from "@/presentation/constants/workout/session/exercise-footer"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { Button } from "@/shared/components/button"
import { motion, radii, sizes, spacing, zIndex } from "@/shared/theme"
import { RestBar } from "./rest-bar"
import { RestFinishedPrompt } from "./rest-finished-prompt"

const { footer: COPY } = WORKOUT_EXECUTION_COPY

interface ExerciseFooterProps {
  onFinish: () => void
}

export function ExerciseFooter({ onFinish }: ExerciseFooterProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { session, exerciseIndex } = useWorkoutSession()
  const goToExercise = useWorkoutSessionStore(({ actions }) => {
    return actions.goToExercise
  })
  const isFirstExercise = exerciseIndex === 0
  const isLastExercise = exerciseIndex === session.exercises.length - 1

  return (
    <View
      style={[
        styles.container,
        { paddingBottom: Math.max(insets.bottom, spacing[5]) },
      ]}
    >
      <RestBar />

      <RestFinishedPrompt onFinish={onFinish} />

      <View style={styles.actions}>
        <Pressable
          onPress={() => {
            goToExercise(exerciseIndex - 1)
          }}
          disabled={isFirstExercise}
          accessibilityRole="button"
          accessibilityLabel={COPY.previous}
          accessibilityState={{ disabled: isFirstExercise }}
          style={({ pressed }) => {
            return [
              styles.previous,
              isFirstExercise && styles.disabled,
              pressed && styles.pressed,
            ]
          }}
        >
          <ChevronLeft size={sizes.icon.lg} color={colors.text.primary} />
        </Pressable>

        {isLastExercise ? (
          <Button
            label={COPY.finish}
            icon={Flag}
            size="lg"
            onPress={onFinish}
            style={styles.primary}
          />
        ) : (
          <Button
            label={COPY.next}
            iconRight={ChevronRight}
            size="lg"
            onPress={() => {
              goToExercise(exerciseIndex + 1)
            }}
            style={styles.primary}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      gap: spacing[2.5],
      paddingHorizontal: sizes.screen.paddingX,
      paddingTop: spacing[3],
      borderTopWidth: 1,
      backgroundColor: theme.colors.surface.background,
      borderTopColor: theme.colors.workout.run.progress.track,
      zIndex: zIndex.footer,
    },
    actions: {
      flexDirection: "row",
      gap: spacing[2.5],
    },
    previous: {
      width: sizes.button.lg,
      height: sizes.button.lg,
      borderRadius: radii.full,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.colors.workout.run.progress.track,
    },
    disabled: {
      opacity: DISABLED_OPACITY,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
    primary: {
      flex: 1,
    },
  }
})
