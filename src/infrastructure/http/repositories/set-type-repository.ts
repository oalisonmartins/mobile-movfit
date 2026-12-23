import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  WorkoutSetTypeResponse,
  WorkoutSetTypesResponse,
} from "@/infrastructure/http/types/set-type"
import type { CreateWorkoutSetTypeInput } from "@/shared/contracts/inputs/set-type"
import type { SetTypeRepository } from "@/shared/contracts/repositories/set-type-repository"
import type { WorkoutSetType } from "@/shared/contracts/workout"

export class HttpSetTypeRepository implements SetTypeRepository {
  constructor(private readonly api: AxiosInstance) {}

  async createWorkoutSetType(
    input: CreateWorkoutSetTypeInput,
  ): Promise<WorkoutSetType> {
    try {
      const {
        data: { workoutSetType },
      } = await this.api.post<WorkoutSetTypeResponse>(
        "/workouts/set-types",
        input,
      )

      return workoutSetType
    } catch (error) {
      throw toApiError(error)
    }
  }

  async deleteWorkoutSetType(workoutSetTypeId: string): Promise<string> {
    try {
      await this.api.delete<void>(`/workouts/set-types/${workoutSetTypeId}`)

      return workoutSetTypeId
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getWorkoutSetTypes(): Promise<WorkoutSetType[]> {
    try {
      const {
        data: { workoutSetTypes },
      } = await this.api.get<WorkoutSetTypesResponse>("/workouts/set-types")

      return workoutSetTypes
    } catch (error) {
      throw toApiError(error)
    }
  }
}
