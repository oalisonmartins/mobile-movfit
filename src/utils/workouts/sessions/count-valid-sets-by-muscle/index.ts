import type { SetsByMuscle } from "@/domain/types/workout-volume"
import { findPlanExercise } from "../find-plan-exercise"
import { isValidSet } from "../is-valid-set"
import { CountValidSetsByMuscleInput } from "./types"

export const countValidSetsByMuscle = ({
  session,
  workoutDays,
  setTypeOptions,
}: CountValidSetsByMuscleInput) => {
  const setsByMuscle: SetsByMuscle = {}

  for (const sessionExercise of session.exercises) {
    const muscle = findPlanExercise(workoutDays, sessionExercise)?.primaryMuscle

    if (!muscle) {
      continue
    }

    const validSetsCount = sessionExercise.sets.filter(
      workoutSet =>
        workoutSet.completedAt !== null &&
        isValidSet(workoutSet, setTypeOptions),
    ).length

    setsByMuscle[muscle] = (setsByMuscle[muscle] ?? 0) + validSetsCount
  }

  return setsByMuscle
}
