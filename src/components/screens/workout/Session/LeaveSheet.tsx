import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { ConfirmSheet } from "@/components/common/BottomSheet"
import { Text } from "@/components/common/Text"
import { fonts, spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useElapsedSeconds } from "@/hooks/use-elapsed-seconds"
import { formatTimerFromSeconds } from "@/utils/dates/format-timer-from-seconds"
import { useWorkoutSession } from "./context"

const { leave: COPY } = WORKOUT_EXECUTION_COPY

const SUMMARY_RADIUS = 16

type Props = {
  visible: boolean
  onClose: () => void
  onConfirm: () => void
  onDiscard: () => void
}

export const LeaveSheet = ({
  visible,
  onClose,
  onConfirm,
  onDiscard,
}: Props) => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { session } = useWorkoutSession()
  const elapsedSeconds = useElapsedSeconds(session.startedAt)
  const summary = colors.workout.run.summary
  const sets = session.exercises.flatMap(exercise => exercise.sets)
  const doneSetsCount = sets.filter(
    workoutSet => workoutSet.completedAt !== null,
  ).length
  const doneExercisesCount = session.exercises.filter(exercise =>
    exercise.sets.every(workoutSet => workoutSet.completedAt !== null),
  ).length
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
      visible={visible}
      onClose={onClose}
      onConfirm={onConfirm}
      icon="pause"
      title={COPY.title}
      description={COPY.describeDescription(session.name)}
      confirmLabel={COPY.confirm}
      cancelLabel={COPY.cancel}
      destructiveAction={{ label: COPY.discard, onPress: onDiscard }}
    >
      <View style={[styles.summary, { backgroundColor: summary.background }]}>
        {stats.map(({ key, parts: [value, label] }) => (
          <Text key={key} variant="sm" color={summary.text} style={styles.stat}>
            <Text variant="sm" color={summary.value} style={styles.value}>
              {value}
            </Text>
            {label}
          </Text>
        ))}
      </View>
    </ConfirmSheet>
  )
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: "row",
    gap: spacing[2],
    paddingVertical: spacing[3],
    paddingHorizontal: spacing[3.5],
    borderRadius: SUMMARY_RADIUS,
  },
  stat: {
    flex: 1,
    fontVariant: ["tabular-nums"],
  },
  value: {
    fontFamily: fonts.bold,
  },
})
