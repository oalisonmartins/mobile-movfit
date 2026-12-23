import { findExerciseHistory } from "@/domain/helpers/workouts/sessions/find-exercise-history"
import { FindPreviousExerciseInput } from "./types"

export function findPreviousExercise(input: FindPreviousExerciseInput) {
  return findExerciseHistory({ ...input, limit: 1 }).at(0)
}
