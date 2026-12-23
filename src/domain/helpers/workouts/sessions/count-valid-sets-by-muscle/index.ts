import { findPlanExercise } from "@/domain/helpers/workouts/sessions/find-plan-exercise"
import { isValidSet } from "@/domain/helpers/workouts/sessions/is-valid-set"
import type { SetsByMuscle } from "@/shared/types/workout-volume"
import { CountValidSetsByMuscleInput } from "./types"

export function countValidSetsByMuscle({
  session,
  workoutDays,
  setTypeOptions,
}: CountValidSetsByMuscleInput) {
  const setsByMuscle: SetsByMuscle = {}

  for (const sessionExercise of session.exercises) {
    const muscle = findPlanExercise(workoutDays, sessionExercise)?.primaryMuscle

    if (!muscle) {
      continue
    }

    const validSetsCount = sessionExercise.sets.filter(workoutSet => {
      return (
        workoutSet.completedAt !== null &&
        isValidSet(workoutSet, setTypeOptions)
      )
    }).length

    setsByMuscle[muscle] = (setsByMuscle[muscle] ?? 0) + validSetsCount
  }

  return setsByMuscle
}
