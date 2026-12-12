import { DEFAULT_SET_TYPE_ID } from "@/constants/set-types"
import { MIN_SETS } from "@/constants/workout/plan/sets"
import type { WorkoutSetType } from "@/domain/types/set-type"
import type { WorkoutExercise } from "@/domain/types/workout"
import { fromApiSetTypeId } from "./set-types/from-api-set-type-id"

export const getPlannedSetTypeIds = (
  exercise: WorkoutExercise,
  workoutSetTypes: WorkoutSetType[],
): string[] => {
  if (exercise.sets.length > 0) {
    return exercise.sets
      .slice()
      .sort((a, b) => a.order - b.order)
      .map(plannedSet => fromApiSetTypeId(plannedSet.typeId, workoutSetTypes))
  }

  return Array.from(
    { length: Math.max(exercise.targetSets, MIN_SETS) },
    () => DEFAULT_SET_TYPE_ID,
  )
}
