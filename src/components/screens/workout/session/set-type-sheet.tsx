import { StyleSheet } from "react-native-unistyles"
import { BottomSheet } from "@/components/shared/bottom-sheet"
import { SetTypePicker } from "@/components/shared/set-type-picker"
import { Text } from "@/components/shared/text"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { spacing } from "@/constants/theme"
import { WORKOUT_EXECUTION_COPY } from "@/copies/screens/workout-execution"
import { useWorkoutSession as useWorkoutSessionStore } from "@/stores/workout-session"
import type { SetTypeOption } from "@/types/set-type"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"

const { setType: COPY } = WORKOUT_EXECUTION_COPY

export const SetTypeSheet = () => {
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const updateSet = useWorkoutSessionStore(({ actions }) => actions.updateSet)

  const isVisible = setEditor?.mode === "type"
  const setIndex = exercise.sets.findIndex(
    workoutSet => workoutSet.id === setEditor?.setId,
  )
  const workoutSet = isVisible ? exercise.sets[setIndex] : undefined
  const label = getSetLabels(exercise.sets, setTypeOptions)[setIndex]

  const selectType = (typeId: string) => {
    if (workoutSet) {
      updateSet({ exerciseIndex, setId: workoutSet.id, patch: { typeId } })
    }

    closeSetEditor()
  }

  const resetRemovedType = (option: SetTypeOption) => {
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
