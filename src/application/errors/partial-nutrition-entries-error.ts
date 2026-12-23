import type { CreateNutritionEntryInput } from "@/shared/contracts/inputs/nutrition"
import type { NutritionEntry } from "@/shared/types/nutrition-entry"

export class PartialNutritionEntriesError extends Error {
  constructor(
    public readonly createdEntries: NutritionEntry[],
    public readonly pendingInputs: CreateNutritionEntryInput[],
    public readonly reason: unknown,
  ) {
    super(reason instanceof Error ? reason.message : "Partial nutrition log")
  }
}
