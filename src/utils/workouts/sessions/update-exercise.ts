import { WorkoutSession, WorkoutSessionExercise } from "@/types/workout-session"

type Input = {
  session: WorkoutSession
  exerciseIndex: number
  update: (exercise: WorkoutSessionExercise) => WorkoutSessionExercise
}

export const updateExercise = ({
  session,
  exerciseIndex,
  update,
}: Input): WorkoutSession => ({
  ...session,
  exercises: session.exercises.map((exercise, index) =>
    index === exerciseIndex ? update(exercise) : exercise,
  ),
})
