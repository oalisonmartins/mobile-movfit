import { StyleSheet } from "react-native-unistyles"
import { DEFAULT_SET_TYPE_ID } from "@/application/adapters/workout"
import { useWorkoutSession as useWorkoutSessionStore } from "@/application/stores/workout-session"
import { SetTypePicker } from "@/presentation/components/set-type-picker"
import { WORKOUT_EXECUTION_COPY } from "@/presentation/copies/screens/workout-execution"
import { getSetLabels } from "@/presentation/helpers/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "@/presentation/hooks/components/use-workout-session"
import { BottomSheet } from "@/shared/components/bottom-sheet"
import { Text } from "@/shared/components/text"
import type { SetTypeOption } from "@/shared/contracts/workout"
import { spacing } from "@/shared/theme"

const { setType: COPY } = WORKOUT_EXECUTION_COPY

export function SetTypeSheet() {
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const updateSet = useWorkoutSessionStore(({ actions }) => {
    return actions.updateSet
  })

  const isVisible = setEditor?.mode === "type"
  const setIndex = exercise.sets.findIndex(workoutSet => {
    return workoutSet.id === setEditor?.setId
  })
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex]

  function selectType(typeId: string) {
    if (workoutSet) {
      updateSet({ exerciseIndex, setId: workoutSet.id, patch: { typeId } })
    }

    closeSetEditor()
  }

  function resetRemovedType(option: SetTypeOption) {
    if (workoutSet?.typeId === option.id) {
      updateSet({
        exerciseIndex,
        setId: workoutSet.id,
        patch: { typeId: DEFAULT_SET_TYPE_ID },
      })
    }
  }

  return (
    <BottomSheet
      isVisible={!!workoutSet}
      onClose={closeSetEditor}
      title={label ? COPY.describeTitle(label) : COPY.title}
      description={COPY.describeDescription(exercise.name)}
    >
      <SetTypePicker
        isVisible={isVisible}
        selectedId={workoutSet?.typeId ?? DEFAULT_SET_TYPE_ID}
        onSelect={selectType}
        onRemoveCustom={resetRemovedType}
      />

      <Text variant="caption" tone="muted" style={styles.note}>
        {COPY.plannedNote}
      </Text>
    </BottomSheet>
  )
}

const styles = StyleSheet.create({
  note: {
    paddingHorizontal: spacing[1.5],
  },
})
