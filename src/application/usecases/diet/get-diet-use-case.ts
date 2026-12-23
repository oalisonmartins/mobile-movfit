import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { Diet } from "@/shared/types/diet"

export class GetDietUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "getDiet">,
  ) {}

  execute(dietId: string): Promise<Diet> {
    return this.dietRepository.getDiet(dietId)
  }
}
