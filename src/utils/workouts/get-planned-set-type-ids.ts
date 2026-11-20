import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import type { WorkoutSetType } from "@/types/set-type"
import type { WorkoutExercise } from "@/types/workout"
import { fromApiSetTypeId } from "./set-types/from-api-set-type-id"

const MIN_SETS = 1

export const getPlannedSetTypeIds = (
  exercise: WorkoutExercise,
  workoutSetTypes: WorkoutSetType[],
): string[] => {
  if (exercise.sets.length > 0) {
    return exercise.sets
      .slice()
      .sort((first, second) => first.order - second.order)
      .map(plannedSet => fromApiSetTypeId(plannedSet.typeId, workoutSetTypes))
  }

  return Array.from(
    { length: Math.max(exercise.targetSets, MIN_SETS) },
    () => DEFAULT_SET_TYPE_ID,
  )
}
