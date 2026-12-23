import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { fromKilograms } from "@/application/adapters/units"
import {
  findPreviousExercise,
  getExerciseVolume,
} from "@/application/adapters/workout"
import { formatDecimal } from "@/application/helpers/numbers/format-decimal"
import { formatNumber } from "@/application/helpers/numbers/format-number"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { useSessionReport } from "@/presentation/hooks/components/use-session-report"
import { Delta } from "@/shared/components/delta"
import { Panel } from "@/shared/components/panel"
import { Text } from "@/shared/components/text"
import type { WorkoutSessionExercise } from "@/shared/contracts/workout"
import { SetRow } from "./set-row"

interface ExerciseProps {
  exercise: WorkoutSessionExercise
}

export function Exercise({ exercise }: ExerciseProps) {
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
            formatDecimal={formatDecimal}
            value={volumeDifference}
            unit={units.weight}
            tone={volumeDifference > 0 ? "success" : "neutral"}
          />
        )}
      </View>

      <View>
        {exercise.sets.map((workoutSet, setIndex) => {
          return (
            <SetRow
              key={workoutSet.id}
              workoutSet={workoutSet}
              label={labels[setIndex] ?? ""}
              isBodyweight={exercise.isBodyweight}
              isFirst={setIndex === 0}
            />
          )
        })}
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
