import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ProgressTrack } from "@/components/common/Progress"
import { Text } from "@/components/common/Text"
import { useWorkoutSession } from "./context"

export const Progress = () => {
  const {
    theme: { colors, spacing },
  } = useUnistyles()
  const { session, exerciseIndex } = useWorkoutSession()

  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const completedSetsCount = sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length

  return (
    <View style={{ gap: spacing[1.5] }}>
      <ProgressTrack
        value={sets.length ? completedSetsCount / sets.length : 0}
        color={colors.workout.run.progress.fill}
      />
      <View style={styles.row}>
        <Text variant="captionStrong" tone="brand">
          Exercício {exerciseIndex + 1} de {session.exercises.length}
        </Text>
        <Text variant="caption" tone="muted" style={styles.count}>
          {completedSetsCount}/{sets.length} séries
        </Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  count: {
    fontVariant: ["tabular-nums"],
  },
})
