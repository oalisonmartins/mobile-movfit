import { WorkoutSessionExercise } from "@/shared/types/workout-session"

export type ExerciseReference = Pick<
  WorkoutSessionExercise,
  "workoutExerciseId" | "name"
>
