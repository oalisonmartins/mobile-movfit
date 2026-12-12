import type { WorkoutSetType } from "@/domain/types/set-type"

export const toApiSetTypeId = (
  setTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) => {
  const workoutSetType = workoutSetTypes.find(
    currentSetType => currentSetType.key === setTypeId,
  )

  return workoutSetType?.id ?? setTypeId
}
