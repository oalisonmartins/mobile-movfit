import { WorkoutSessionSet } from "@/domain/types/workout-session"

export const hasLoad = (workoutSet: WorkoutSessionSet) => {
  if ((workoutSet.weightInKg ?? 0) > 0) {
    return true
  }

  return false
}
