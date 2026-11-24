import { WorkoutSessionExercise } from "@/types/workout-session"

export type ExerciseReference = Pick<
  WorkoutSessionExercise,
  "workoutExerciseId" | "name"
>
