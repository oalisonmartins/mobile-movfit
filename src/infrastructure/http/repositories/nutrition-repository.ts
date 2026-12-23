import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  NutritionEntriesResponse,
  NutritionEntryResponse,
  NutritionProgressResponse,
} from "@/infrastructure/http/types/nutrition"
import type {
  CreateNutritionEntryInput,
  GetNutritionLoggedDaysInput,
} from "@/shared/contracts/inputs/nutrition"
import type {
  NutritionEntry,
  NutritionProgress,
} from "@/shared/contracts/nutrition"
import type { NutritionRepository } from "@/shared/contracts/repositories/nutrition-repository"

export class HttpNutritionRepository implements NutritionRepository {
  constructor(private readonly api: AxiosInstance) {}

  async createNutritionEntry(
    input: CreateNutritionEntryInput,
  ): Promise<NutritionEntry> {
    try {
      const {
        data: { nutritionEntry },
      } = await this.api.post<NutritionEntryResponse>(
        "/nutrition-entries/me",
        input,
      )

      return nutritionEntry
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getNutritionProgress(date: string): Promise<NutritionProgress> {
    try {
      const {
        data: { nutritionProgress, dayType },
      } = await this.api.get<NutritionProgressResponse>(
        "/nutrition-logs/me/progress",
        { params: { date } },
      )

      return {
        items: nutritionProgress,
        dayType: dayType ?? null,
      }
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getNutritionEntries({
    from,
    to,
  }: GetNutritionLoggedDaysInput): Promise<NutritionEntry[]> {
    try {
      const {
        data: { nutritionEntries },
      } = await this.api.get<NutritionEntriesResponse>(
        "/nutrition-entries/me",
        { params: { from, to } },
      )
      return nutritionEntries
    } catch (error) {
      throw toApiError(error)
    }
  }
}
