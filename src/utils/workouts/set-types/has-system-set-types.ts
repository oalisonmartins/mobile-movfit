import { SET_TYPES } from "@/domain/enums/workout"
import type { WorkoutSetType } from "@/domain/types/set-type"

export const hasSystemSetTypes = (workoutSetTypes: WorkoutSetType[]) => {
  const hasAllSetTypes = SET_TYPES.every(setType =>
    workoutSetTypes.some(workoutSetType => workoutSetType.key === setType),
  )

  if (hasAllSetTypes) {
    return true
  }

  return false
}
