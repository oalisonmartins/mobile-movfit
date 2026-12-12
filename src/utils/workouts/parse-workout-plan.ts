import type { SerializedWorkoutPlan, WorkoutPlan } from "@/domain/types/workout"

export const parseWorkoutPlan = (
  workoutPlan: SerializedWorkoutPlan,
): WorkoutPlan => {
  return {
    ...workoutPlan,
    createdAt: new Date(workoutPlan.createdAt),
  }
}
