import type { WorkoutSetType } from "@/domain/types/set-type"

export const fromApiSetTypeId = (
  apiSetTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) => {
  const workoutSetType = workoutSetTypes.find(
    currentSetType => currentSetType.id === apiSetTypeId,
  )

  return workoutSetType?.key ?? apiSetTypeId
}
