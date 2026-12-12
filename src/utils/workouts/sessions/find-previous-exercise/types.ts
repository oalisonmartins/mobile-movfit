import {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/domain/types/workout-session"

export type FindPreviousExerciseInput = {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
}
