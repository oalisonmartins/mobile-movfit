import { BottomSheet } from "@/components/common/BottomSheet"
import { SetTypePicker } from "@/components/common/SetTypePicker"
import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { useWorkoutSessionStore } from "@/stores/workout"
import type { SetTypeOption } from "@/types/set-type"
import { getSetLabels } from "@/utils/workouts/sessions/get-set-labels"
import { useWorkoutSession } from "./context"

export const SetTypeSheet = () => {
  const { exercise, exerciseIndex, setTypeOptions, setEditor, closeSetEditor } =
    useWorkoutSession()
  const updateSet = useWorkoutSessionStore(state => state.updateSet)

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
      visible={!!workoutSet}
      onClose={closeSetEditor}
      title={label ? `Tipo da série ${label}` : "Tipo da série"}
      description={exercise.name}
    >
      <SetTypePicker
        isVisible={isVisible}
        selectedId={workoutSet?.typeId ?? DEFAULT_SET_TYPE_ID}
        onSelect={selectType}
        onRemoveCustom={resetRemovedType}
      />
    </BottomSheet>
  )
}
