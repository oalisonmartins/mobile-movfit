import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Text } from "@/components/common/Text"
import { fonts, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useWorkoutSession } from "./context"

const { finish: COPY } = WORKOUT_EXECUTION_COPY

const LIST_RADIUS = 16
const ROW_MIN_HEIGHT = 40

type Props = {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
}

export const FinishSheet = ({ visible, onClose, onConfirm }: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session } = useWorkoutSession()
  const summary = colors.workout.run.summary
  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const doneSetsCount = sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length
  const pendingExercises = session.exercises
    .map(exercise => ({
      key: exercise.workoutExerciseId,
      name: exercise.name,
      pendingCount: exercise.sets.filter(
        workoutSet => workoutSet.completedAt === null,
      ).length,
    }))
    .filter(exercise => exercise.pendingCount > 0)
  const pendingSetsCount = sets.length - doneSetsCount

  return (
    <ConfirmSheet
      visible={visible}
      onClose={onClose}
      onConfirm={onConfirm}
      icon="flag"
      tone={pendingSetsCount > 0 ? "warning" : "brand"}
      title={COPY.title}
      description={
        pendingSetsCount > 0
          ? COPY.describePending(pendingSetsCount)
          : COPY.describeComplete(doneSetsCount)
      }
      confirmLabel={COPY.confirm}
      cancelLabel={COPY.cancel}
    >
      {pendingExercises.length > 0 ? (
        <View style={[styles.list, { backgroundColor: summary.background }]}>
          {pendingExercises.map((exercise, exerciseIndex) => (
            <View
              key={exercise.key}
              style={[
                styles.row,
                exerciseIndex > 0 && {
                  borderTopWidth: 1,
                  borderTopColor: summary.divider,
                },
              ]}
            >
              <Text
                variant="sm"
                color={summary.text}
                numberOfLines={1}
                style={styles.name}
              >
                {exercise.name}
              </Text>
              <Text variant="sm" color={summary.pending} style={styles.left}>
                {COPY.describeLeft(exercise.pendingCount)}
              </Text>
            </View>
          ))}
        </View>
      ) : null}
    </ConfirmSheet>
  )
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: spacing[0.5],
    paddingHorizontal: spacing[3.5],
    borderRadius: LIST_RADIUS,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    minHeight: ROW_MIN_HEIGHT,
  },
  name: {
    flex: 1,
  },
  left: {
    fontFamily: fonts.bold,
    fontVariant: ["tabular-nums"],
  },
})
