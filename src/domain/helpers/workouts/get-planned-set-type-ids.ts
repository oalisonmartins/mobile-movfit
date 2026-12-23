import { DEFAULT_SET_TYPE_ID } from "@/domain/constants/default-set-type"
import { MIN_SETS } from "@/domain/constants/workout/plan/sets"
import { fromApiSetTypeId } from "@/domain/helpers/workouts/set-types/from-api-set-type-id"
import type { WorkoutSetType } from "@/shared/types/set-type"
import type { WorkoutExercise } from "@/shared/types/workout"

export function getPlannedSetTypeIds(
  exercise: WorkoutExercise,
  workoutSetTypes: WorkoutSetType[],
): string[] {
  if (exercise.sets.length > 0) {
    return exercise.sets
      .slice()
      .sort((a, b) => {
        return a.order - b.order
      })
      .map(plannedSet => {
        return fromApiSetTypeId(plannedSet.typeId, workoutSetTypes)
      })
  }

  return Array.from({ length: Math.max(exercise.targetSets, MIN_SETS) }, () => {
    return DEFAULT_SET_TYPE_ID
  })
}
