import { addDays } from "date-fns"
import type {
  GetNutritionLoggedDaysInput,
  NutritionEntriesResponse,
} from "@/infrastructure/http/types/nutrition"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"

export class GetNutritionLoggedDaysService {
  async execute({ from, to }: GetNutritionLoggedDaysInput): Promise<string[]> {
    try {
      const {
        data: { nutritionEntries },
      } = await protectedApi.get<NutritionEntriesResponse>(
        "/nutrition-entries/me",
        {
          params: {
            from,
            to: toApiDate(addDays(parseApiDate(to), 1)),
          },
        },
      )

      return [
        ...new Set(
          nutritionEntries.map(entry => toApiDate(new Date(entry.date))),
        ),
      ]
    } catch (error) {
      throw toApiError(error)
    }
  }
}
