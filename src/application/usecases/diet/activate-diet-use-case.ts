import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"

export class ActivateDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "activateDiet">,
  ) {}

  execute(dietId: string): Promise<void> {
    return this.dietRepository.activateDiet(dietId)
  }
}
