import type { NutritionEntry } from "@/domain/types/nutrition-entry"
import { PartialNutritionEntriesError } from "@/infrastructure/http/errors/partial-nutrition-entries-error"
import type { CreateNutritionEntryInput } from "@/infrastructure/http/types/nutrition"
import { CreateNutritionEntryService } from "./create-nutrition-entry-service"

export class CreateNutritionEntriesService {
  async execute(
    inputs: CreateNutritionEntryInput[],
  ): Promise<NutritionEntry[]> {
    const createNutritionEntryService = new CreateNutritionEntryService()
    const createdEntries: NutritionEntry[] = []

    for (const [index, input] of inputs.entries()) {
      try {
        createdEntries.push(await createNutritionEntryService.execute(input))
      } catch (error) {
        if (createdEntries.length === 0) throw error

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
