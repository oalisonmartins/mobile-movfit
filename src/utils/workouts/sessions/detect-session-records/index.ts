import type {
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/domain/types/workout-session"
import type { SessionRecord } from "@/domain/types/workout-volume"
import { findBestSet } from "../find-best-set"
import { findExerciseHistory } from "../find-exercise-history"
import { formatSetPerformance } from "../format-set-performance"
import { isValidSet } from "../is-valid-set"
import { hasLoad } from "./has-load"
import { isBetterSet } from "./is-better-set"
import { DetectSessionRecordsInput } from "./types"

export const detectSessionRecords = ({
  session,
  sessions,
  setTypeOptions,
  unitSystem,
}: DetectSessionRecordsInput): SessionRecord[] => {
  const getValidSets = (exercise: WorkoutSessionExercise) => {
    return exercise.sets.filter(
      workoutSet =>
        workoutSet.completedAt !== null &&
        workoutSet.reps !== null &&
        isValidSet(workoutSet, setTypeOptions),
    )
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

    const format = (workoutSet: WorkoutSessionSet) => {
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
