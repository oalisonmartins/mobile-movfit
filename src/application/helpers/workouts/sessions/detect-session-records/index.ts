import { formatSetPerformance } from "@/application/helpers/workouts/sessions/format-set-performance"
import { findBestSet } from "@/domain/helpers/workouts/sessions/find-best-set"
import { findExerciseHistory } from "@/domain/helpers/workouts/sessions/find-exercise-history"
import { isValidSet } from "@/domain/helpers/workouts/sessions/is-valid-set"
import type {
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/shared/types/workout-session"
import type { SessionRecord } from "@/shared/types/workout-volume"
import { hasLoad } from "./has-load"
import { isBetterSet } from "./is-better-set"
import { DetectSessionRecordsInput } from "./types"

export function detectSessionRecords({
  session,
  sessions,
  setTypeOptions,
  unitSystem,
}: DetectSessionRecordsInput): SessionRecord[] {
  function getValidSets(exercise: WorkoutSessionExercise) {
    return exercise.sets.filter(workoutSet => {
      return (
        workoutSet.completedAt !== null &&
        workoutSet.reps !== null &&
        isValidSet(workoutSet, setTypeOptions)
      )
    })
  }

  return session.exercises.flatMap(exercise => {
    const currentBestSet = findBestSet(getValidSets(exercise))
    const history = findExerciseHistory({
      sessions,
      exercise,
      beforeSessionId: session.id,
      limit: sessions.length,
    })
    const previousBestSet = findBestSet(history.flatMap(getValidSets))

    if (
      !currentBestSet ||
      !previousBestSet ||
      !isBetterSet(currentBestSet, previousBestSet)
    ) {
      return []
    }

    if (!hasLoad(currentBestSet) && !hasLoad(previousBestSet)) {
      return [
        {
          exerciseName: exercise.name,
          current: `${currentBestSet.reps} repetições`,
          previous: `antes ${previousBestSet.reps}`,
        },
      ]
    }

    function format(workoutSet: WorkoutSessionSet) {
      return formatSetPerformance({
        ...workoutSet,
        isBodyweight: exercise.isBodyweight,
        unitSystem,
      })
    }

    return [
      {
        exerciseName: exercise.name,
        current: format(currentBestSet),
        previous: `antes ${format(previousBestSet)}`,
      },
    ]
  })
}
