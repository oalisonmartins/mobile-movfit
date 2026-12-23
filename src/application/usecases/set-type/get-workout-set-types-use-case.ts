import type { SetTypeRepository } from "@/shared/contracts/repositories/set-type-repository"
import type { WorkoutSetType } from "@/shared/types/set-type"

export class GetWorkoutSetTypesUseCase {
  constructor(
    private readonly setTypeRepository: Pick<
      SetTypeRepository,
      "getWorkoutSetTypes"
    >,
  ) {}

  execute(): Promise<WorkoutSetType[]> {
    return this.setTypeRepository.getWorkoutSetTypes()
  }
}
