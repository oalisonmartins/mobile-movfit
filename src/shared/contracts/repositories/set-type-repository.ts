import type { CreateWorkoutSetTypeInput } from "@/shared/contracts/inputs/set-type"
import type { WorkoutSetType } from "@/shared/types/set-type"

export interface SetTypeRepository {
  createWorkoutSetType(
    input: CreateWorkoutSetTypeInput,
  ): Promise<WorkoutSetType>
  deleteWorkoutSetType(workoutSetTypeId: string): Promise<string>
  getWorkoutSetTypes(): Promise<WorkoutSetType[]>
}
