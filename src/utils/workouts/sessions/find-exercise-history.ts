import type {
  WorkoutSession,
  WorkoutSessionExercise,
} from "@/types/workout-session"
import { matchesSessionExercise } from "./matches-session-exercise"

interface FindExerciseHistoryInput {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  beforeSessionId?: string
  limit: number
}

export const findExerciseHistory = ({
  sessions,
  exercise,
  beforeSessionId,
  limit,
}: FindExerciseHistoryInput) => {
  const startIndex = beforeSessionId
    ? sessions.findIndex(session => session.id === beforeSessionId) + 1
    : 0
  const history: WorkoutSessionExercise[] = []

  for (const session of sessions.slice(startIndex)) {
    const match = session.exercises.find(sessionExercise =>
      matchesSessionExercise(sessionExercise, exercise),
    )

    if (match) history.push(match)
    if (history.length === limit) break
  }

  return history
}
