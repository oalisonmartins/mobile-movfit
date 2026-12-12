import type { WorkoutSetType } from "@/domain/types/set-type"

export interface WorkoutSetTypesResponse {
  workoutSetTypes: WorkoutSetType[]
}

export interface WorkoutSetTypeResponse {
  workoutSetType: WorkoutSetType
}

export interface CreateWorkoutSetTypeInput {
  name: string
}
