import type { CreateNutritionEntryInput } from "@/shared/contracts/inputs/nutrition"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"
import type { NutritionEntry } from "@/shared/types/nutrition-entry"

export class CreateNutritionEntryUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "createNutritionEntry"
    >,
  ) {}

  execute(input: CreateNutritionEntryInput): Promise<NutritionEntry> {
    return this.nutritionRepository.createNutritionEntry(input)
  }
}
