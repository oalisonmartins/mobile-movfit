import { ExerciseDraft } from "@/types/workout-draft"

export const createExerciseDraft = (name: string, sets = 3, restInSeconds = 60): ExerciseDraft => {
  return {
    name,
    sets: String(sets),
    rest: String(restInSeconds),
  }
}
