import { addDays } from "date-fns"
import type { NutritionEntry } from "@/domain/types/nutrition-entry"
import type { NutritionEntriesResponse } from "@/infrastructure/http/types/nutrition"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"

export class GetNutritionEntriesOfDayService {
  async execute(day: string): Promise<NutritionEntry[]> {
    try {
      const {
        data: { nutritionEntries },
      } = await protectedApi.get<NutritionEntriesResponse>(
        "/nutrition-entries/me",
        {
          params: {
            from: day,
            to: toApiDate(addDays(parseApiDate(day), 1)),
          },
        },
      )

      return nutritionEntries.filter(
        entry => toApiDate(new Date(entry.date)) === day,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
