import type { SetTypeOption } from "@/types/set-type"
import type { SetsByMuscle } from "@/types/training-volume"
import type { WorkoutDay } from "@/types/workout"
import type { WorkoutSession } from "@/types/workout-session"
import { findPlanExercise } from "./find-plan-exercise"
import { isValidSet } from "./is-valid-set"

interface CountValidSetsByMuscleInput {
  session: WorkoutSession
  workoutDays: WorkoutDay[]
  setTypeOptions: SetTypeOption[]
}

export const countValidSetsByMuscle = ({
  session,
  workoutDays,
  setTypeOptions,
}: CountValidSetsByMuscleInput) => {
  const setsByMuscle: SetsByMuscle = {}

  for (const sessionExercise of session.exercises) {
    const muscle = findPlanExercise(workoutDays, sessionExercise)?.primaryMuscle

    if (!muscle) continue

    const validSetsCount = sessionExercise.sets.filter(
      workoutSet =>
        workoutSet.completedAt !== null &&
        isValidSet(workoutSet, setTypeOptions),
    ).length

    setsByMuscle[muscle] = (setsByMuscle[muscle] ?? 0) + validSetsCount
  }

  return setsByMuscle
}
