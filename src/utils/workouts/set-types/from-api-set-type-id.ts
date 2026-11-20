import type { WorkoutSetType } from "@/types/set-type"

export const fromApiSetTypeId = (
  apiSetTypeId: string,
  workoutSetTypes: WorkoutSetType[],
) =>
  workoutSetTypes.find(workoutSetType => workoutSetType.id === apiSetTypeId)
    ?.key ?? apiSetTypeId
