import type { NutritionEntry } from "@/domain/types/nutrition-entry"
import type {
  CreateNutritionEntryInput,
  NutritionEntryResponse,
} from "@/infrastructure/http/types/nutrition"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CreateNutritionEntryService {
  async execute(input: CreateNutritionEntryInput): Promise<NutritionEntry> {
    try {
      const {
        data: { nutritionEntry },
      } = await protectedApi.post<NutritionEntryResponse>(
        "/nutrition-entries/me",
        input,
      )

      return nutritionEntry
    } catch (error) {
      throw toApiError(error)
    }
  }
}
