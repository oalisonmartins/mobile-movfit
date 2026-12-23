import type { CreateWorkoutSetTypeInput } from "@/shared/contracts/inputs/set-type"
import type { SetTypeRepository } from "@/shared/contracts/repositories/set-type-repository"
import type { WorkoutSetType } from "@/shared/types/set-type"

export class CreateWorkoutSetTypeUseCase {
  constructor(
    private readonly setTypeRepository: Pick<
      SetTypeRepository,
      "createWorkoutSetType"
    >,
  ) {}

  execute(input: CreateWorkoutSetTypeInput): Promise<WorkoutSetType> {
    return this.setTypeRepository.createWorkoutSetType(input)
  }
}
