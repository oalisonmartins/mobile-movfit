import type {
  CreateNutritionEntryInput,
  GetNutritionLoggedDaysInput,
} from "@/shared/contracts/inputs/nutrition"
import type { NutritionEntry } from "@/shared/types/nutrition-entry"
import type { NutritionProgress } from "@/shared/types/nutrition-progress"

export interface NutritionRepository {
  createNutritionEntry(
    input: CreateNutritionEntryInput,
  ): Promise<NutritionEntry>
  getNutritionProgress(date: string): Promise<NutritionProgress>
  getNutritionEntries(
    input: GetNutritionLoggedDaysInput,
  ): Promise<NutritionEntry[]>
}
