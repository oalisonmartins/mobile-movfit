import { ExerciseDraft } from "@/types/workout-draft"

export const createExerciseDraft = (name: string, sets = 3, reps = 12, restInSeconds = 60): ExerciseDraft => {
  return {
    name,
    sets: String(sets),
    reps: String(reps),
    rest: String(restInSeconds),
  }
}
