import {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/shared/types/workout-session"

export interface UpdateExerciseInput {
  session: WorkoutSession
  exerciseIndex: number
  update: (exercise: WorkoutSessionExercise) => WorkoutSessionExercise
}

export function updateExercise({
  session,
  exerciseIndex,
  update,
}: UpdateExerciseInput): WorkoutSession {
  return {
    ...session,
    exercises: session.exercises.map((exercise, index) => {
      if (index === exerciseIndex) {
        return update(exercise)
      }

      return exercise
    }),
  }
}
