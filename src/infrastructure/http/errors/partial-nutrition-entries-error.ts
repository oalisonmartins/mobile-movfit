import type { NutritionEntry } from "@/domain/types/nutrition-entry"
import type { CreateNutritionEntryInput } from "@/infrastructure/http/types/nutrition"

export class PartialNutritionEntriesError extends Error {
  constructor(
    public readonly createdEntries: NutritionEntry[],
    public readonly pendingInputs: CreateNutritionEntryInput[],
    public readonly reason: unknown,
  ) {
    super(reason instanceof Error ? reason.message : "Partial nutrition log")
  }
}
