import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { Diet } from "@/shared/types/diet"

export class GetActiveDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "getActiveDiet">,
  ) {}

  execute(): Promise<Diet | null> {
    return this.dietRepository.getActiveDiet()
  }
}
