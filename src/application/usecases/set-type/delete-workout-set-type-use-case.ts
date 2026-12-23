import type { SetTypeRepository } from "@/shared/contracts/repositories/set-type-repository"

export class DeleteWorkoutSetTypeUseCase {
  constructor(
    private readonly setTypeRepository: Pick<
      SetTypeRepository,
      "deleteWorkoutSetType"
    >,
  ) {}

  execute(workoutSetTypeId: string): Promise<string> {
    return this.setTypeRepository.deleteWorkoutSetType(workoutSetTypeId)
  }
}
