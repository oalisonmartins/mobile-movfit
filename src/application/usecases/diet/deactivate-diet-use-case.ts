import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"

export class DeactivateDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "deactivateDiet">,
  ) {}

  execute(dietId: string): Promise<void> {
    return this.dietRepository.deactivateDiet(dietId)
  }
}
