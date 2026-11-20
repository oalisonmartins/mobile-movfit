import type {
  WorkoutSession,
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/types/workout-session"
import { matchesSessionExercise } from "./matches-session-exercise"

interface FindRecentExercisePerformancesInput {
  sessions: WorkoutSession[]
  exercise: Pick<WorkoutSessionExercise, "workoutExerciseId" | "name">
  limit: number
}

export interface ExercisePerformance {
  performedAt: string
  sets: WorkoutSessionSet[]
}

export const findRecentExercisePerformances = ({
  sessions,
  exercise,
  limit,
}: FindRecentExercisePerformancesInput) => {
  const performances: ExercisePerformance[] = []

  for (const session of sessions) {
    const sessionExercise = session.exercises.find(currentExercise =>
      matchesSessionExercise(currentExercise, exercise),
    )
    const performedSets =
      sessionExercise?.sets.filter(workoutSet => workoutSet.reps !== null) ?? []

    if (performedSets.length > 0) {
      performances.push({
        performedAt: session.completedAt ?? session.startedAt,
        sets: performedSets,
      })
    }

    if (performances.length === limit) break
  }

  return performances
}
