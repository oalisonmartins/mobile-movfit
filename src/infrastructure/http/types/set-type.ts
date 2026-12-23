import type { WorkoutSetType } from "@/shared/contracts/workout"

export interface WorkoutSetTypesResponse {
  workoutSetTypes: WorkoutSetType[]
}

export interface WorkoutSetTypeResponse {
  workoutSetType: WorkoutSetType
}
