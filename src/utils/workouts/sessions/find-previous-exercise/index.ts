import { findExerciseHistory } from "../find-exercise-history"
import { FindPreviousExerciseInput } from "./types"

export const findPreviousExercise = (input: FindPreviousExerciseInput) => {
  return findExerciseHistory({ ...input, limit: 1 }).at(0)
}
