import type {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/types/workout-session"
import { findExerciseHistory } from "./find-exercise-history"

interface FindPreviousExerciseInput {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
}

export const findPreviousExercise = (input: FindPreviousExerciseInput) =>
  findExerciseHistory({ ...input, limit: 1 }).at(0)
