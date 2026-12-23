import type { SerializedWorkoutPlan } from "@/infrastructure/http/types/workout"
import type { WorkoutPlan } from "@/shared/contracts/workout"

export function parseWorkoutPlan(
  workoutPlan: SerializedWorkoutPlan,
): WorkoutPlan {
  return {
    ...workoutPlan,
    createdAt: new Date(workoutPlan.createdAt),
  }
}
