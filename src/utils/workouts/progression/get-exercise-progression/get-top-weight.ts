import { WorkoutSessionSet } from "@/domain/types/workout-session"

export const getTopWeight = (sets: WorkoutSessionSet[]) => {
  return Math.max(...sets.map(workoutSet => workoutSet.weightInKg ?? 0))
}
