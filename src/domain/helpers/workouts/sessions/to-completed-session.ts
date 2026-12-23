import type { WorkoutSession } from "@/shared/types/workout-session"

export function toCompletedSession(session: WorkoutSession): WorkoutSession {
  return {
    ...session,
    completedAt: new Date().toISOString(),
    exercises: session.exercises
      .map(exercise => {
        return {
          ...exercise,
          sets: exercise.sets.filter(workoutSet => {
            return workoutSet.completedAt !== null
          }),
        }
      })
      .filter(exercise => {
        return exercise.sets.length > 0
      }),
  }
}
