import type { SerializedWorkoutPlan, WorkoutPlan } from "@/types/workout"

export const parseWorkoutPlan = (
  workoutPlan: SerializedWorkoutPlan,
): WorkoutPlan => ({
  ...workoutPlan,
  createdAt: new Date(workoutPlan.createdAt),
})
