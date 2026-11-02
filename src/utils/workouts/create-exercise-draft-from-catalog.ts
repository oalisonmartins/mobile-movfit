import type { Exercise } from "@/types/exercise"
import type { ExerciseDraft, RepsRange } from "@/types/workout-draft"
import { createExerciseDraft } from "./create-exercise-draft"

export const createExerciseDraftFromCatalog = (exercise: Exercise, repsRange: RepsRange): ExerciseDraft => {
  return {
    ...createExerciseDraft(exercise.name),
    exerciseId: exercise.id,
    primaryMuscle: exercise.primaryMuscle,
    isBodyweight: exercise.isBodyweight,
    minReps: String(repsRange.minReps),
    maxReps: String(repsRange.maxReps),
  }
}
