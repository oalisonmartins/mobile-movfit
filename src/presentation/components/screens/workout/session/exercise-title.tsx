import { BookOpen } from "lucide-react-native"
import { Pressable, View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { Text } from "@/shared/components/text"
import { motion, radii, sizes, spacing } from "@/shared/theme"

const { exercise: COPY } = WORKOUT_EXECUTION_COPY

export function ExerciseTitle() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exercise, exerciseIndex, openGuide } = useWorkoutSession()
  const doneSetsCount = exercise.sets.filter(workoutSet => {
    return workoutSet.completedAt !== null
  }).length

  return (
    <View style={styles.container}>
      <View style={styles.texts}>
        <Text variant="label" tone="muted">
          {COPY.describePosition(
            exerciseIndex + 1,
            session.exercises.length,
            doneSetsCount,
            exercise.sets.length,
          )}
        </Text>

        <Text variant="pageTitle" accessibilityRole="header">
          {exercise.name}
        </Text>
      </View>

      <Pressable
        onPress={openGuide}
        accessibilityRole="button"
        accessibilityLabel={COPY.guide}
        style={({ pressed }) => {
          return [styles.guide, pressed && styles.pressed]
        }}
      >
        <BookOpen size={sizes.icon.md} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    container: {
      flexDirection: "row",
      alignItems: "flex-end",
      gap: spacing[2],
      paddingLeft: spacing[1],
    },
    texts: {
      flex: 1,
      gap: spacing[0.5],
    },
    guide: {
      width: sizes.minTouch,
      height: sizes.minTouch,
      borderRadius: radii.full,
      borderWidth: 1,
      alignItems: "center",
      justifyContent: "center",
      borderColor: theme.colors.surface.border,
    },
    pressed: {
      opacity: motion.pressedOpacity,
    },
  }
})
