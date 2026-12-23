import type { SetTypeOption } from "@/shared/types/set-type"
import type { WorkoutSessionExercise } from "@/shared/types/workout-session"
import { isValidSet } from "./is-valid-set"

export function getExerciseVolume(
  exercise: WorkoutSessionExercise,
  options: SetTypeOption[],
) {
  return exercise.sets
    .filter(workoutSet => {
      return isValidSet(workoutSet, options)
    })
    .reduce((total, workoutSet) => {
      return total + (workoutSet.weightInKg ?? 0) * (workoutSet.reps ?? 0)
    }, 0)
}
