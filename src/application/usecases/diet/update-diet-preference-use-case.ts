import type { DietRepository } from "@/shared/contracts/repositories/diet-repository"
import type { UpdateDietPreferenceInput } from "@/shared/types/diet"

export class UpdateDietPreferenceUseCase {
  constructor(
    private readonly dietRepository: Pick<
      DietRepository,
      "updateDietPreference"
    >,
  ) {}

  execute(input: UpdateDietPreferenceInput): Promise<void> {
    return this.dietRepository.updateDietPreference(input)
  }
}
