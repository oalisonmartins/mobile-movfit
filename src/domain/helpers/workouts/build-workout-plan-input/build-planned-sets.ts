import { toApiSetTypeId } from "@/domain/helpers/workouts/set-types/to-api-set-type-id"
import { WorkoutPlanMode } from "@/shared/enums/workout"
import { WorkoutSetType } from "@/shared/types/set-type"
import { ExerciseDraft } from "@/shared/types/workout-draft"

export function buildPlannedSets(
  exercise: ExerciseDraft,
  mode: WorkoutPlanMode,
  workoutSetTypes: WorkoutSetType[],
) {
  if (mode === "BASIC") {
    return {
      targetSets: exercise.setTypeIds.length,
    }
  }

  return {
    sets: exercise.setTypeIds.map(setTypeId => {
      return {
        typeId: toApiSetTypeId(setTypeId, workoutSetTypes),
      }
    }),
  }
}
