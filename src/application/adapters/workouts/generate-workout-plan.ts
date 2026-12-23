import { createDraftExerciseFromCatalog } from "@/application/helpers/workouts/create-draft-exercise-from-catalog"
import { generateWorkoutPlan as generatePlan } from "@/domain/helpers/workouts/generate-workout-plan"
import type { GenerateWorkoutPlanInput } from "@/domain/helpers/workouts/generate-workout-plan/types"

export type { GenerateWorkoutPlanInput }

export function generateWorkoutPlan(input: GenerateWorkoutPlanInput) {
  return generatePlan({ ...input, createDraftExerciseFromCatalog })
}
