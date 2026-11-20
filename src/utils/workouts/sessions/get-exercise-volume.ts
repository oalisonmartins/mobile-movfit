import type { SetTypeOption } from "@/types/set-type"
import type { WorkoutSessionExercise } from "@/types/workout-session"
import { isValidSet } from "./is-valid-set"

export const getExerciseVolume = (
  exercise: WorkoutSessionExercise,
  options: SetTypeOption[],
) =>
  exercise.sets
    .filter(workoutSet => isValidSet(workoutSet, options))
    .reduce(
      (total, workoutSet) =>
        total + (workoutSet.weightInKg ?? 0) * (workoutSet.reps ?? 0),
      0,
    )
