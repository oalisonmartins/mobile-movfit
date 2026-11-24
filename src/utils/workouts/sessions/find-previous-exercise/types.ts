import { WorkoutSession, WorkoutSessionExercise } from "@/types/workout-session"

export type FindPreviousExerciseInput = {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
}
