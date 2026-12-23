import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { SUMMARY_RADIUS } from "@/presentation/constants/workout/session/leave-sheet"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { useElapsedSeconds } from "@/presentation/hooks/use-elapsed-seconds"
import { ConfirmSheet } from "@/shared/components/bottom-sheet/confirm-sheet"
import { Text } from "@/shared/components/text"
import { formatTimerFromSeconds } from "@/shared/helpers/dates/format-timer-from-seconds"
import { fonts, spacing } from "@/shared/theme"

const { leave: COPY } = WORKOUT_EXECUTION_COPY

interface LeaveSheetProps {
  isVisible: boolean
  onClose: () => void
  onConfirm: () => void
  onDiscard: () => void
}

export function LeaveSheet({
  isVisible,
  onClose,
  onConfirm,
  onDiscard,
}: LeaveSheetProps) {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session } = useWorkoutSession()
  const elapsedSeconds = useElapsedSeconds(session.startedAt)
  const summary = colors.workout.run.summary
  const sets = session.exercises.flatMap(exercise => {
    return exercise.sets
  })
  const doneSetsCount = sets.filter(workoutSet => {
    return workoutSet.completedAt !== null
  }).length
  const doneExercisesCount = session.exercises.filter(exercise => {
    return exercise.sets.every(workoutSet => {
      return workoutSet.completedAt !== null
    })
  }).length
  const stats = [
    {
      key: "time",
      parts: COPY.describeTime(formatTimerFromSeconds(elapsedSeconds)),
    },
    { key: "sets", parts: COPY.describeSets(doneSetsCount, sets.length) },
    {
      key: "exercises",
      parts: COPY.describeExercises(
        doneExercisesCount,
        session.exercises.length,
      ),
    },
  ]

  return (
    <ConfirmSheet
      isVisible={isVisible}
      onClose={onClose}
      onConfirm={onConfirm}
      icon="pause"
      title={COPY.title}
      description={COPY.describeDescription(session.name)}
      confirmLabel={COPY.confirm}
      cancelLabel={COPY.cancel}
      destructiveAction={{ label: COPY.discard, onPress: onDiscard }}
    >
      <View style={styles.summary}>
        {stats.map(({ key, parts: [value, label] }) => {
          return (
            <Text
              key={key}
              variant="sm"
              color={summary.text}
              style={styles.stat}
            >
              <Text variant="sm" color={summary.value} style={styles.value}>
                {value}
              </Text>

              {label}
            </Text>
          )
        })}
      </View>
    </ConfirmSheet>
  )
}

const styles = StyleSheet.create(theme => {
  return {
    summary: {
      flexDirection: "row",
      gap: spacing[2],
      paddingVertical: spacing[3],
      paddingHorizontal: spacing[3.5],
      borderRadius: SUMMARY_RADIUS,
      backgroundColor: theme.colors.workout.run.summary.background,
    },
    stat: {
      flex: 1,
      fontVariant: ["tabular-nums"],
    },
    value: {
      fontFamily: fonts.bold,
    },
  }
})
