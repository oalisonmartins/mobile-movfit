import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { Food } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

const SEARCH_LIMIT = 20

interface ApiResponse {
  foods: Food[]
}

export const useFoodSearch = (term: string) => {
  return useQuery({
    queryKey: keys.foods.search(term),
    queryFn: async () => {
      try {
        const {
          data: { foods },
        } = await protectedApi.get<ApiResponse>("/foods", {
          params: {
            name: term || undefined,
            limit: SEARCH_LIMIT,
            offset: 0,
          },
        })

        return foods
      } catch (err) {
        throw toApiError(err)
      }
    },
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
}
