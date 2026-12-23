import { matchesSessionExercise } from "@/domain/helpers/workouts/sessions/matches-session-exercise"
import type { WorkoutSessionExercise } from "@/shared/types/workout-session"
import { FindExerciseHistoryInput } from "./types"

export function findExerciseHistory({
  sessions,
  exercise,
  beforeSessionId,
  limit,
}: FindExerciseHistoryInput) {
  // biome-ignore format: ternário legível
  const startIndex = beforeSessionId
    ? sessions.findIndex(session =>  { return session.id === beforeSessionId }) + 1
    : 0

  const history: WorkoutSessionExercise[] = []

  for (const session of sessions.slice(startIndex)) {
    const matchedExercise = session.exercises.find(sessionExercise => {
      return matchesSessionExercise(sessionExercise, exercise)
    })

    if (matchedExercise) {
      history.push(matchedExercise)
    }

    if (history.length === limit) {
      break
    }
  }

  return history
}
