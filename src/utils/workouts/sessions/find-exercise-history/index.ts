import type { WorkoutSessionExercise } from "@/domain/types/workout-session"
import { matchesSessionExercise } from "../matches-session-exercise"
import { FindExerciseHistoryInput } from "./types"

export const findExerciseHistory = ({
  sessions,
  exercise,
  beforeSessionId,
  limit,
}: FindExerciseHistoryInput) => {
  // biome-ignore format: ternário legível
  const startIndex = beforeSessionId
    ? sessions.findIndex(session => session.id === beforeSessionId) + 1
    : 0

  const history: WorkoutSessionExercise[] = []

  for (const session of sessions.slice(startIndex)) {
    const matchedExercise = session.exercises.find(sessionExercise =>
      matchesSessionExercise(sessionExercise, exercise),
    )

    if (matchedExercise) {
      history.push(matchedExercise)
    }

    if (history.length === limit) {
      break
    }
  }

  return history
}
