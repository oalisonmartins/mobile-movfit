import { Trash2 } from "lucide-react-native"
import { useEffect, useState } from "react"
import { View } from "react-native"
import { StyleSheet, useUnistyles } from "react-native-unistyles"
import { formatSetPerformance } from "@/application/helpers/workouts/sessions/format-set-performance"
import { useUnitSystem } from "@/application/hooks/use-unit-system"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { getSetTypeBackground } from "@/presentation/helpers/workouts/sessions/get-set-type-background"
import { getSetTypeColor } from "@/presentation/helpers/workouts/sessions/get-set-type-color"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Button } from "@/shared/components/button"
import { spacing } from "@/shared/theme"
import { Header } from "./header"
import { NoteField } from "./note-field"
import { RepsInReservePicker } from "./reps-in-reserve-picker"

const { details: COPY } = WORKOUT_EXECUTION_COPY

export function SetDetailsSheet() {
  const {
    theme: { colors },
  } = useUnistyles()
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const { unitSystem } = useUnitSystem()
  const updateSet = useWorkoutSessionStore(({ actions }) => {
    return actions.updateSet
  })
  const removeSet = useWorkoutSessionStore(({ actions }) => {
    return actions.removeSet
  })
  const [repsInReserve, setRepsInReserve] = useState<number | null>(null)
  const [notes, setNotes] = useState("")

  const isVisible = setEditor?.mode === "details"
  const setIndex = exercise.sets.findIndex(workoutSet => {
    return workoutSet.id === setEditor?.setId
  })
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex] ?? ""
  const workoutSetId = workoutSet?.id
  const isCompleted = !!workoutSet?.completedAt
  const done = colors.workout.run.setDone

  useEffect(() => {
    if (!workoutSetId) {
      return
    }

    const editedSet = exercise.sets.find(item => {
      return item.id === workoutSetId
    })

    setRepsInReserve(editedSet?.repsInReserve ?? null)
    setNotes(editedSet?.notes ?? "")
  }, [workoutSetId, exercise.sets])

  function save() {
    if (workoutSet) {
      updateSet({
        exerciseIndex,
        setId: workoutSet.id,
        patch: { repsInReserve, notes: notes.trim() || null },
      })
    }

    closeSetEditor()
  }

  function remove() {
    if (workoutSet) {
      removeSet({ exerciseIndex, setId: workoutSet.id })
    }

    closeSetEditor()
  }

  function addSuggestion(suggestion: string) {
    setNotes(currentNotes => {
      return currentNotes.trim()
        ? `${currentNotes.trim()}, ${suggestion.toLowerCase()}`
        : suggestion
    })
  }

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
