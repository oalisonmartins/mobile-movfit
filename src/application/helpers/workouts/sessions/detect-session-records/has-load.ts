import { WorkoutSessionSet } from "@/shared/types/workout-session"

export function hasLoad(workoutSet: WorkoutSessionSet) {
  if ((workoutSet.weightInKg ?? 0) > 0) {
    return true
  }

  return false
}
