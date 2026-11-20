import { View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { useUnitSystem } from "@/hooks/use-unit-system"
import type { ExerciseDraft } from "@/types/workout-draft"
import { MetricInput } from "../MetricInput"
import {
  MAX_REPS,
  MAX_REPS_IN_RESERVE,
  MAX_REST_IN_SECONDS,
  MIN_REPS,
  MIN_REPS_IN_RESERVE,
  MIN_REST_IN_SECONDS,
  REST_STEP_IN_SECONDS,
  WEIGHT_INCREMENT_INPUT,
} from "./constants"
import { styles } from "./styles"

type Props = {
  exercise: ExerciseDraft
  onChange: (patch: Partial<ExerciseDraft>) => void
}

export const Metrics = ({ exercise, onChange }: Props) => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { unitSystem, units } = useUnitSystem()
  const weightIncrementInput = WEIGHT_INCREMENT_INPUT[unitSystem]

  return (
    <View style={{ gap: spacing[3], paddingTop: spacing[1] }}>
      <View style={[styles.row, { gap: spacing[3] }]}>
        <MetricInput
          label="Repetições mín."
          value={exercise.minReps}
          step={1}
          min={MIN_REPS}
          max={MAX_REPS}
          accessibilityLabel={`mínimo de repetições de ${exercise.name}`}
          onChangeText={minReps => onChange({ minReps })}
        />
        <MetricInput
          label="Repetições máx."
          value={exercise.maxReps}
          step={1}
          min={MIN_REPS}
          max={MAX_REPS}
          accessibilityLabel={`máximo de repetições de ${exercise.name}`}
          onChangeText={maxReps => onChange({ maxReps })}
        />
      </View>

      <View style={[styles.row, { gap: spacing[3] }]}>
        <MetricInput
          label="RIR alvo"
          value={exercise.repsInReserve}
          step={1}
          min={MIN_REPS_IN_RESERVE}
          max={MAX_REPS_IN_RESERVE}
          accessibilityLabel={`repetições em reserva de ${exercise.name}`}
          onChangeText={repsInReserve => onChange({ repsInReserve })}
        />
        <MetricInput
          label={
            exercise.isBodyweight ? "Aumento de lastro" : "Aumento de carga"
          }
          value={exercise.weightIncrement}
          unit={units.weight}
          step={weightIncrementInput.step}
          min={weightIncrementInput.min}
          max={weightIncrementInput.max}
          fractionDigits={1}
          accessibilityLabel={`aumento de carga em ${units.weight} de ${exercise.name}`}
          onChangeText={weightIncrement => onChange({ weightIncrement })}
        />
      </View>

      <View style={styles.row}>
        <MetricInput
          label="Descanso entre séries"
          value={exercise.rest}
          unit="s"
          step={REST_STEP_IN_SECONDS}
          min={MIN_REST_IN_SECONDS}
          max={MAX_REST_IN_SECONDS}
          accessibilityLabel={`descanso em segundos de ${exercise.name}`}
          onChangeText={rest => onChange({ rest })}
        />
      </View>
    </View>
  )
}
