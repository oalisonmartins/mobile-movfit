import type { Exercise } from "@/types/exercise"
import type { ExerciseDraft } from "@/types/workout-draft"
import { createExerciseDraft } from "./create-exercise-draft"

export const createExerciseDraftFromCatalog = (exercise: Exercise): ExerciseDraft => {
  return { ...createExerciseDraft(exercise.name), exerciseId: exercise.id }
}
