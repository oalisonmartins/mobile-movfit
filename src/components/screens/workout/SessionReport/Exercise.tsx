import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { Delta } from "@/components/common/Delta"
import { Panel } from "@/components/common/Panel"
import { Text } from "@/components/common/Text"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { formatNumber } from "@/utils/numbers/format-number"
import { findPreviousExercise } from "@/utils/workouts/sessions/find-previous-exercise"
import { getExerciseVolume } from "@/utils/workouts/sessions/get-exercise-volume"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useSessionReport } from "./context"
import { SetRow } from "./SetRow"

type Props = {
  exercise: WorkoutSessionExercise
}

export const Exercise = ({ exercise }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()

  const labels = getSetLabels(exercise.sets, setTypeOptions)
  const volumeInKg = getExerciseVolume(exercise, setTypeOptions)
  const previousExercise = findPreviousExercise({ sessions, exercise, beforeSessionId: session.id })
  const volumeDifference = previousExercise ? volumeInKg - getExerciseVolume(previousExercise, setTypeOptions) : 0

  return (
    <Panel.Root>
      <View style={[styles.header, { gap: spacing[3] }]}>
        <View style={styles.texts}>
          <Text variant="panelTitle" accessibilityRole="header">
            {exercise.name}
          </Text>
          <Text variant="caption" tone="muted">
            {exercise.sets.length} {exercise.sets.length === 1 ? "série" : "séries"}
            {volumeInKg > 0 ? ` · ${formatNumber(volumeInKg)} kg de volume` : ""}
          </Text>
        </View>
        {previousExercise && volumeDifference !== 0 ? (
          <Delta value={volumeDifference} unit="kg" tone={volumeDifference > 0 ? "success" : "neutral"} />
        ) : null}
      </View>

      <View>
        {exercise.sets.map((workoutSet, setIndex) => (
          <SetRow
            key={workoutSet.id}
            workoutSet={workoutSet}
            label={labels[setIndex] ?? ""}
            isBodyweight={exercise.isBodyweight}
            isFirst={setIndex === 0}
          />
        ))}
      </View>
    </Panel.Root>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  texts: {
    flex: 1,
  },
})
