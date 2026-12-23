import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { DietPreference } from "@/shared/types/diet"

export class GetDietPreferenceUseCase {
  constructor(
    private readonly dietRepository: Pick<DietRepository, "getDietPreference">,
  ) {}

  execute(): Promise<DietPreference> {
    return this.dietRepository.getDietPreference()
  }
}
