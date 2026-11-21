import { BookOpen } from "lucide-react-native"
import { Pressable, StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Text } from "@/components/common/Text"
import { motion, radii, sizes, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useWorkoutSession } from "./context"

const { exercise: COPY } = WORKOUT_EXECUTION_COPY

export const ExerciseTitle = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session, exercise, exerciseIndex, openGuide } = useWorkoutSession()
  const doneSetsCount = exercise.sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length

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
        style={({ pressed }) => [
          styles.guide,
          { borderColor: colors.surface.border },
          pressed && styles.pressed,
        ]}
      >
        <BookOpen size={sizes.icon.md} color={colors.text.primary} />
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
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
  },
  pressed: {
    opacity: motion.pressedOpacity,
  },
})
