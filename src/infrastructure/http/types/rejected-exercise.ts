import type { RejectedExercise } from "@/shared/contracts/workout"

export interface RejectedExercisesResponse {
  rejectedExercises: RejectedExercise[]
}

export interface RejectedExerciseResponse {
  rejectedExercise: RejectedExercise
}
