import type { WorkoutSession } from "@/domain/types/workout-session"

export const toCompletedSession = (session: WorkoutSession): WorkoutSession => {
  return {
    ...session,
    completedAt: new Date().toISOString(),
    exercises: session.exercises
      .map(exercise => ({
        ...exercise,
        sets: exercise.sets.filter(
          workoutSet => workoutSet.completedAt !== null,
        ),
      }))
      .filter(exercise => exercise.sets.length > 0),
  }
}
