import { SET_TYPES } from "@/shared/enums/workout"
import type { WorkoutSetType } from "@/shared/types/set-type"

export function hasSystemSetTypes(workoutSetTypes: WorkoutSetType[]) {
  const hasAllSetTypes = SET_TYPES.every(setType => {
    return workoutSetTypes.some(workoutSetType => {
      return workoutSetType.key === setType
    })
  })

  if (hasAllSetTypes) {
    return true
  }

  return false
}
