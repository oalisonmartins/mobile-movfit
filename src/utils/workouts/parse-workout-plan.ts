import type { SerializedWorkoutPlan, WorkoutPlan } from "@/types/workout"

export const parseWorkoutPlan = (
  workoutPlan: SerializedWorkoutPlan,
): WorkoutPlan => {
  return {
    ...workoutPlan,
    createdAt: new Date(workoutPlan.createdAt),
  }
}
