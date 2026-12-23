import { PartialNutritionEntriesError } from "@/application/errors/partial-nutrition-entries-error"
import type { CreateNutritionEntryInput } from "@/shared/contracts/inputs/nutrition"
import type { NutritionEntry } from "@/shared/contracts/nutrition"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"

export class CreateNutritionEntriesUseCase {
  constructor(
    private readonly nutritionRepository: Pick<
      NutritionRepository,
      "createNutritionEntry"
    >,
  ) {}

  async execute(
    inputs: CreateNutritionEntryInput[],
  ): Promise<NutritionEntry[]> {
    const createdEntries: NutritionEntry[] = []

    for (const [index, input] of inputs.entries()) {
      try {
        createdEntries.push(
          await this.nutritionRepository.createNutritionEntry(input),
        )
      } catch (error) {
        if (createdEntries.length === 0) {
          throw error
        }

        throw new PartialNutritionEntriesError(
          createdEntries,
          inputs.slice(index),
          error,
        )
      }
    }

    return createdEntries
  }
}
