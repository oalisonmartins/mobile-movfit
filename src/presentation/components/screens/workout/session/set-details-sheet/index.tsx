import { Trash2 } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { spacing } from "@/constants/theme"
import { BottomSheet } from "@/presentation/components/shared/bottom-sheet"
import { Button } from "@/presentation/components/shared/button"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { useUnitSystem } from "@/presentation/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/presentation/stores/workout-session"
import { formatSetPerformance } from "@/utils/workouts/sessions/format-set-performance"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { getSetTypeBackground } from "@/utils/workouts/sessions/get-set-type-background"
import { getSetTypeColor } from "@/utils/workouts/sessions/get-set-type-color"
import { useWorkoutSession } from "../context"
import { Header } from "./header"
import { NoteField } from "./note-field"
import { RepsInReservePicker } from "./reps-in-reserve-picker"

const { details: COPY } = WORKOUT_EXECUTION_COPY

export const SetDetailsSheet = () => {
  const {
    theme: { colors },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const updateSet = useWorkoutSessionStore(({ actions }) => actions.updateSet)
  const removeSet = useWorkoutSessionStore(({ actions }) => actions.removeSet)
  const [repsInReserve, setRepsInReserve] = useState<number | null>(null)
  const [notes, setNotes] = useState("")

  const isVisible = setEditor?.mode === "details"
  const setIndex = exercise.sets.findIndex(
    workoutSet => workoutSet.id === setEditor?.setId,
  )
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex] ?? ""
  const workoutSetId = workoutSet?.id
  const isCompleted = !!workoutSet?.completedAt
  const done = colors.workout.run.setDone

  useEffect(() => {
    if (!workoutSetId) {
      return
    }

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

  const addSuggestion = (suggestion: string) =>
    setNotes(currentNotes =>
      currentNotes.trim()
        ? `${currentNotes.trim()}, ${suggestion.toLowerCase()}`
        : suggestion,
    )

  const performance =
    workoutSet && workoutSet.reps !== null
      ? formatSetPerformance({
          ...workoutSet,
          isBodyweight: exercise.isBodyweight,
          unitSystem,
        })
      : null
  const typeId = workoutSet?.typeId ?? ""

  return (
    <BottomSheet
      isVisible={!!workoutSet}
      onClose={closeSetEditor}
      hasCloseButton={false}
    >
      <View style={styles.content}>
        <Header
          label={label}
          title={COPY.describeTitle(label)}
          description={COPY.describeDescription(exercise.name, performance)}
          badgeColor={isCompleted ? done.text : getSetTypeColor(colors, typeId)}
          badgeBackground={
            isCompleted ? done.background : getSetTypeBackground(colors, typeId)
          }
          closeLabel={COPY.close}
          onClose={closeSetEditor}
        />

        <RepsInReservePicker
          value={repsInReserve}
          onChange={setRepsInReserve}
        />

        <NoteField
          value={notes}
          onChange={setNotes}
          onAddSuggestion={addSuggestion}
        />

        <View style={styles.actions}>
          <Button label={COPY.save} size="lg" isFullWidth onPress={save} />

          <Button
            label={COPY.remove}
            icon={Trash2}
            variant="destructiveQuiet"
            isFullWidth
            onPress={remove}
          />
        </View>
      </View>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  actions: {
    gap: spacing[1],
  },
})
