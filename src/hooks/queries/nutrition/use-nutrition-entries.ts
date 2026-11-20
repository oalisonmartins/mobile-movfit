import { useQuery } from "@tanstack/react-query"
import { addDays } from "date-fns"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { NutritionEntry } from "@/types/nutrition-entry"
import { parseApiDate } from "@/utils/dates/parse-api-date"
import { toApiDate } from "@/utils/dates/to-api-date"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  nutritionEntries: NutritionEntry[]
}

export const useNutritionEntries = (day: string) => {
  return useQuery({
    queryKey: keys.nutritions.entries(day, day),
    queryFn: async () => {
      try {
        const {
          data: { nutritionEntries },
        } = await protectedApi.get<ApiResponse>("/nutrition-entries/me", {
          params: {
            from: day,
            to: toApiDate(addDays(parseApiDate(day), 1)),
          },
        })

        return nutritionEntries.filter(
          entry => toApiDate(new Date(entry.date)) === day,
        )
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
