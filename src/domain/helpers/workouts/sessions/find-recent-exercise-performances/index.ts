import { matchesSessionExercise } from "@/domain/helpers/workouts/sessions/matches-session-exercise"
import {
  ExercisePerformance,
  FindRecentExercisePerformancesInput,
} from "./types"

export function findRecentExercisePerformances({
  sessions,
  exercise,
  limit,
}: FindRecentExercisePerformancesInput) {
  const performances: ExercisePerformance[] = []

  for (const session of sessions) {
    const sessionExercise = session.exercises.find(currentExercise => {
      return matchesSessionExercise(currentExercise, exercise)
    })
    const performedSets =
      sessionExercise?.sets.filter(workoutSet => {
        return workoutSet.reps !== null
      }) ?? []

    if (performedSets.length > 0) {
      performances.push({
        performedAt: session.completedAt ?? session.startedAt,
        sets: performedSets,
      })
    }

    if (performances.length === limit) {
      break
    }
  }

  return performances
}
