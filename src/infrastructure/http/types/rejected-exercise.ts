import type { RejectedExercise } from "@/domain/types/rejected-exercise"

export interface RejectedExercisesResponse {
  rejectedExercises: RejectedExercise[]
}

export interface RejectedExerciseResponse {
  rejectedExercise: RejectedExercise
}
