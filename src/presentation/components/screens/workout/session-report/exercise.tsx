import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import type { WorkoutSessionExercise } from "@/domain/types/workout-session"
import { Delta } from "@/presentation/components/shared/delta"
import { Panel } from "@/presentation/components/shared/panel"
import { Text } from "@/presentation/components/shared/text"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { formatNumber } from "@/utils/numbers/format-number"
import { fromKilograms } from "@/utils/units/from-kilograms"
import { findPreviousExercise } from "@/utils/workouts/sessions/find-previous-exercise"
import { getExerciseVolume } from "@/utils/workouts/sessions/get-exercise-volume"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useSessionReport } from "./context"
import { SetRow } from "./set-row"

interface ExerciseProps {
  exercise: WorkoutSessionExercise
}

export const Exercise = ({ exercise }: ExerciseProps) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { session, sessions, setTypeOptions } = useSessionReport()
  const { unitSystem, units } = useUnitSystem()

  const labels = getSetLabels(exercise.sets, setTypeOptions)
  const volumeInKg = getExerciseVolume(exercise, setTypeOptions)
  const previousExercise = findPreviousExercise({
    sessions,
    exercise,
    beforeSessionId: session.id,
  })
  const volume = fromKilograms(volumeInKg, unitSystem)
  const volumeDifference = previousExercise
    ? fromKilograms(
        volumeInKg - getExerciseVolume(previousExercise, setTypeOptions),
        unitSystem,
      )
    : 0

  return (
    <Panel.Root>
      <View style={[styles.header, { gap: spacing[3] }]}>
        <View style={styles.texts}>
          <Text variant="panelTitle" accessibilityRole="header">
            {exercise.name}
          </Text>

          <Text variant="caption" tone="muted">
            {exercise.sets.length}{" "}
            {exercise.sets.length === 1 ? "série" : "séries"}
            {volumeInKg > 0
              ? ` · ${formatNumber(volume)} ${units.weight} de volume`
              : ""}
          </Text>
        </View>

        {!!(previousExercise && volumeDifference !== 0) && (
          <Delta
            value={volumeDifference}
            unit={units.weight}
            tone={volumeDifference > 0 ? "success" : "neutral"}
          />
        )}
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
