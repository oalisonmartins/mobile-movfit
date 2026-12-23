import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"

export class DeleteDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "deleteDiet">,
  ) {}

  execute(dietId: string): Promise<void> {
    return this.dietRepository.deleteDiet(dietId)
  }
}
