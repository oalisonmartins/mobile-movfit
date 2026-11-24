import { WorkoutPlanMode } from "@/enums/workout"
import { WorkoutSetType } from "@/types/set-type"
import { ExerciseDraft } from "@/types/workout-draft"
import { toApiSetTypeId } from "../set-types/to-api-set-type-id"

export const buildPlannedSets = (
  exercise: ExerciseDraft,
  mode: WorkoutPlanMode,
  workoutSetTypes: WorkoutSetType[],
) => {
  if (mode === "BASIC") {
    return {
      targetSets: exercise.setTypeIds.length,
    }
  }

  return {
    sets: exercise.setTypeIds.map(setTypeId => ({
      typeId: toApiSetTypeId(setTypeId, workoutSetTypes),
    })),
  }
}
