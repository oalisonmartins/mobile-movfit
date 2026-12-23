import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { DietSummary } from "@/shared/types/diet"

export class GetDietsUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "getDiets">,
  ) {}

  execute(): Promise<DietSummary[]> {
    return this.dietRepository.getDiets()
  }
}
