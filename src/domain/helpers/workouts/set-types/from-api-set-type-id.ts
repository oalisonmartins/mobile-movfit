import type { WorkoutSetType } from "@/shared/types/set-type"

export function fromApiSetTypeId(
  apiSetTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) {
  const workoutSetType = workoutSetTypes.find(currentSetType => {
    return currentSetType.id === apiSetTypeId
  })

  return workoutSetType?.key ?? apiSetTypeId
}
