import type { WorkoutSession, WorkoutSessionExercise } from "@/types/workout-session"

interface FindPreviousExerciseInput {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
}

export const findPreviousExercise = ({ sessions, exercise, beforeSessionId }: FindPreviousExerciseInput) => {
  const startIndex = beforeSessionId ? sessions.findIndex(session => session.id === beforeSessionId) + 1 : 0
  const normalizedName = exercise.name.trim().toLowerCase()

  for (const session of sessions.slice(startIndex)) {
    const match = session.exercises.find(
      sessionExercise =>
        sessionExercise.workoutExerciseId === exercise.workoutExerciseId ||
        sessionExercise.name.trim().toLowerCase() === normalizedName,
    )

    if (match) return match
  }

  return undefined
}
