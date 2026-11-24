import { ChevronLeft, ChevronRight, Flag } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useUnistyles } from "react-native-unistyles"
import { Button } from "@/components/common/Button"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useWorkoutSession as useWorkoutSessionStore } from "@/stores/workout-session"
import { useWorkoutSession } from "./context"
import { RestBar } from "./RestBar"
import { RestFinishedPrompt } from "./RestFinishedPrompt"

const { footer: COPY } = WORKOUT_EXECUTION_COPY

const DISABLED_OPACITY = 0.4

type Props = {
  onFinish: () => void
}

export const ExerciseFooter = ({ onFinish }: Props) => {
  const {
    theme: { colors, zIndex },
  } = useUnistyles()
  const insets = useSafeAreaInsets()
  const { session, exerciseIndex } = useWorkoutSession()
  const goToExercise = useWorkoutSessionStore(
    ({ actions }) => actions.goToExercise,
  )
  const isFirstExercise = exerciseIndex === 0
  const isLastExercise = exerciseIndex === session.exercises.length - 1

  return (
    <View
      style={[
        styles.container,
        {
          zIndex: zIndex.footer,
          paddingBottom: Math.max(insets.bottom, spacing[5]),
          backgroundColor: colors.surface.background,
          borderTopColor: colors.workout.run.progress.track,
        },
      ]}
    >
      <RestBar />
      <RestFinishedPrompt onFinish={onFinish} />
      <View style={styles.actions}>
        <Pressable
          onPress={() => goToExercise(exerciseIndex - 1)}
          disabled={isFirstExercise}
          accessibilityRole="button"
          accessibilityLabel={COPY.previous}
          accessibilityState={{ disabled: isFirstExercise }}
          style={({ pressed }) => [
            styles.previous,
            { borderColor: colors.workout.run.progress.track },
            isFirstExercise && styles.disabled,
            pressed && styles.pressed,
          ]}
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
            onPress={() => goToExercise(exerciseIndex + 1)}
            style={styles.primary}
          />
        )}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    gap: spacing[2.5],
    paddingHorizontal: sizes.screen.paddingX,
    paddingTop: spacing[3],
    borderTopWidth: 1,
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
})
