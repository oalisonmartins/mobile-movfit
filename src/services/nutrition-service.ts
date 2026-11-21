import { addDays } from "date-fns"
import { protectedApi } from "@/lib/axios/protected-api"
import type { NutritionEntry } from "@/types/nutrition-entry"
import type { NutritionProgressItem } from "@/types/nutrition-progress"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { toApiError } from "@/utils/to-api-error"

interface NutritionProgressResponse {
  nutritionProgress: NutritionProgressItem[]
}

interface NutritionEntriesResponse {
  nutritionEntries: NutritionEntry[]
}

export const nutritionService = {
  getProgress: async (date: string) => {
    try {
      const {
        data: { nutritionProgress },
      } = await protectedApi.get<NutritionProgressResponse>(
        "/me/nutrition-logs/progress",
        { params: { date } },
      )

      return nutritionProgress
    } catch (error) {
      throw toApiError(error)
    }
  },
  getEntriesOfDay: async (day: string) => {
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
  },
}
