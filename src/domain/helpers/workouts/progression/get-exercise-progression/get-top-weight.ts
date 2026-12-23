import { WorkoutSessionSet } from "@/shared/types/workout-session"

export function getTopWeight(sets: WorkoutSessionSet[]) {
  return Math.max(
    ...sets.map(workoutSet => {
      return workoutSet.weightInKg ?? 0
    }),
  )
}
