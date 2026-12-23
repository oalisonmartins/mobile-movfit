import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import {
  LIST_RADIUS,
  ROW_MIN_HEIGHT,
} from "@/presentation/constants/workout/session/finish-sheet"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Text } from "@/shared/components/text"
import { fonts, spacing } from "@/shared/theme"

const { finish: COPY } = WORKOUT_EXECUTION_COPY

interface FinishSheetProps {
  isVisible: boolean
  onClose: () => void
  onConfirm: () => void
}

export function FinishSheet({
  isVisible,
  onClose,
  onConfirm,
}: FinishSheetProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session } = useWorkoutSession()
  const summary = colors.workout.run.summary
  const sets = session.exercises.flatMap(exercise => {
    return exercise.sets
  })
  const doneSetsCount = sets.filter(workoutSet => {
    return workoutSet.completedAt !== null
  }).length
  const pendingExercises = session.exercises
    .map(exercise => {
      return {
        key: exercise.workoutExerciseId,
        name: exercise.name,
        pendingCount: exercise.sets.filter(workoutSet => {
          return workoutSet.completedAt === null
        }).length,
      }
    })
    .filter(exercise => {
      return exercise.pendingCount > 0
    })
  const pendingSetsCount = sets.length - doneSetsCount

  return (
    <ConfirmSheet
      isVisible={isVisible}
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
      {pendingExercises.length > 0 && (
        <View style={styles.list}>
          {pendingExercises.map((exercise, exerciseIndex) => {
            return (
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
            )
          })}
        </View>
      )}
    </ConfirmSheet>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    list: {
      paddingVertical: spacing[0.5],
      paddingHorizontal: spacing[3.5],
      borderRadius: LIST_RADIUS,
      backgroundColor: theme.colors.workout.run.summary.background,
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
  }
})
