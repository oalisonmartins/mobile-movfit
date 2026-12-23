import type { WorkoutSetType } from "@/shared/types/set-type"

export function toApiSetTypeId(
  setTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) {
  const workoutSetType = workoutSetTypes.find(currentSetType => {
    return currentSetType.key === setTypeId
  })

  return workoutSetType?.id ?? setTypeId
}
