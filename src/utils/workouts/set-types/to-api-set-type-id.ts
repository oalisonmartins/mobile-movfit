import type { WorkoutSetType } from "@/types/set-type"

export const toApiSetTypeId = (
  setTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) =>
  workoutSetTypes.find(workoutSetType => workoutSetType.key === setTypeId)
    ?.id ?? setTypeId
