import { Trash2 } from "lucide-react-native"
import { useEffect, useState } from "react"
import { StyleSheet, View } from "react-native"
import { useUnistyles } from "react-native-unistyles"
import { BottomSheet } from "@/components/common/BottomSheet"
import { Button } from "@/components/common/Button"
import { ChoiceChip } from "@/components/common/ChoiceChip"
import { Field, Input } from "@/components/common/Input"
import { useUnitSystem } from "@/hooks/use-unit-system"
import { useWorkoutSessionStore } from "@/stores/workout"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"

const NOTES_MAX_LENGTH = 200
const REPS_IN_RESERVE_OPTIONS = [
  { value: 0, label: "0 · falha" },
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4+" },
]
const NOTE_SUGGESTIONS = [
  "Pegada fechada",
  "Pegada aberta",
  "Com pausa",
  "Senti dor",
  "Técnica a melhorar",
]

export const SetDetailsSheet = () => {
  const {
    theme: { spacing },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const updateSet = useWorkoutSessionStore(state => state.updateSet)
  const removeSet = useWorkoutSessionStore(state => state.removeSet)
  const [repsInReserve, setRepsInReserve] = useState<number | null>(null)
  const [notes, setNotes] = useState("")

  const isVisible = setEditor?.mode === "details"
  const setIndex = exercise.sets.findIndex(
    workoutSet => workoutSet.id === setEditor?.setId,
  )
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex]
  const workoutSetId = workoutSet?.id

  useEffect(() => {
    if (!workoutSetId) return

    const editedSet = exercise.sets.find(item => item.id === workoutSetId)

    setRepsInReserve(editedSet?.repsInReserve ?? null)
    setNotes(editedSet?.notes ?? "")
  }, [workoutSetId, exercise.sets])

  const save = () => {
    if (workoutSet) {
      updateSet({
        exerciseIndex,
        setId: workoutSet.id,
        patch: { repsInReserve, notes: notes.trim() || null },
      })
    }

    closeSetEditor()
  }

  const remove = () => {
    if (workoutSet) {
      removeSet({ exerciseIndex, setId: workoutSet.id })
    }

    closeSetEditor()
  }

  const appendSuggestion = (suggestion: string) => {
    setNotes(currentNotes =>
      currentNotes.trim()
        ? `${currentNotes.trim()}, ${suggestion.toLowerCase()}`
        : suggestion,
    )
  }

  const performance =
    workoutSet && workoutSet.reps !== null
      ? formatSetPerformance({
          ...workoutSet,
          isBodyweight: exercise.isBodyweight,
          unitSystem,
        })
      : null

  return (
    <BottomSheet
      visible={!!workoutSet}
      onClose={closeSetEditor}
      title={label ? `Série ${label}` : "Série"}
      description={
        performance ? `${exercise.name} · ${performance}` : exercise.name
      }
    >
      <Field
        label="Quantas repetições ainda caberiam?"
        hint="RIR: repetições na reserva. Nas séries válidas, o ideal costuma ficar entre 1 e 3"
      >
        <View
          style={[styles.chips, { gap: spacing[1.5] }]}
          accessibilityRole="radiogroup"
        >
          {REPS_IN_RESERVE_OPTIONS.map(option => (
            <ChoiceChip
              key={option.value}
              label={option.label}
              isSelected={repsInReserve === option.value}
              onPress={() =>
                setRepsInReserve(
                  repsInReserve === option.value ? null : option.value,
                )
              }
            />
          ))}
        </View>
      </Field>

      <View style={{ gap: spacing[2] }}>
        <Input
          label="Nota da série"
          placeholder="Como foi esta série?"
          multiline
          value={notes}
          onChangeText={setNotes}
          maxLength={NOTES_MAX_LENGTH}
          hint={`${notes.length}/${NOTES_MAX_LENGTH}`}
        />
        <View style={[styles.chips, { gap: spacing[1.5] }]}>
          {NOTE_SUGGESTIONS.map(suggestion => (
            <ChoiceChip
              key={suggestion}
              label={`+ ${suggestion}`}
              isSelected={false}
              onPress={() => appendSuggestion(suggestion)}
            />
          ))}
        </View>
      </View>

      <View style={{ gap: spacing[2] }}>
        <Button label="Salvar" onPress={save} fullWidth />
        <Button
          label="Remover série"
          icon={Trash2}
          variant="ghost"
          onPress={remove}
          fullWidth
        />
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
})
