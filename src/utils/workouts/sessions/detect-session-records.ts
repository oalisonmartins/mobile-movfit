import type { UnitSystem } from "@/enums/profile"
import type { SetTypeOption } from "@/types/set-type"
import type { SessionRecord } from "@/types/training-volume"
import type {
  WorkoutSession,
  WorkoutSessionExercise,
  WorkoutSessionSet,
} from "@/types/workout-session"
import { findBestSet } from "./find-best-set"
import { findExerciseHistory } from "./find-exercise-history"
import { formatSetPerformance } from "./format-set-performance"
import { isValidSet } from "./is-valid-set"

interface DetectSessionRecordsInput {
  session: WorkoutSession
  sessions: WorkoutSession[]
  setTypeOptions: SetTypeOption[]
  unitSystem: UnitSystem
}

const isBetterSet = (
  current: WorkoutSessionSet,
  previous: WorkoutSessionSet,
) => {
  const currentWeight = current.weightInKg ?? 0
  const previousWeight = previous.weightInKg ?? 0

  if (currentWeight !== previousWeight) return currentWeight > previousWeight

  return (current.reps ?? 0) > (previous.reps ?? 0)
}

const hasLoad = (workoutSet: WorkoutSessionSet) =>
  (workoutSet.weightInKg ?? 0) > 0

export const detectSessionRecords = ({
  session,
  sessions,
  setTypeOptions,
  unitSystem,
}: DetectSessionRecordsInput): SessionRecord[] => {
  const getValidSets = (exercise: WorkoutSessionExercise) =>
    exercise.sets.filter(
      workoutSet =>
        workoutSet.completedAt !== null &&
        workoutSet.reps !== null &&
        isValidSet(workoutSet, setTypeOptions),
    )

  return session.exercises.flatMap(exercise => {
    const current = findBestSet(getValidSets(exercise))
    const history = findExerciseHistory({
      sessions,
      exercise,
      beforeSessionId: session.id,
      limit: sessions.length,
    })
    const previous = findBestSet(history.flatMap(getValidSets))

    if (!current || !previous || !isBetterSet(current, previous)) return []

    if (!hasLoad(current) && !hasLoad(previous)) {
      return [
        {
          exerciseName: exercise.name,
          current: `${current.reps} repetições`,
          previous: `antes ${previous.reps}`,
        },
      ]
    }

    const format = (workoutSet: WorkoutSessionSet) =>
      formatSetPerformance({
        ...workoutSet,
        isBodyweight: exercise.isBodyweight,
        unitSystem,
      })

    return [
      {
        exerciseName: exercise.name,
        current: format(current),
        previous: `antes ${format(previous)}`,
      },
    ]
  })
}
