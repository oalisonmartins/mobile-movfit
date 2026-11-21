import { protectedApi } from "@/lib/axios/protected-api"
import type { Food } from "@/types/diet"
import { toApiError } from "@/utils/to-api-error"

const SEARCH_LIMIT = 20

interface FoodsResponse {
  foods: Food[]
}

export const foodService = {
  search: async (term: string) => {
    try {
      const {
        data: { foods },
      } = await protectedApi.get<FoodsResponse>("/foods", {
        params: {
          name: term || undefined,
          limit: SEARCH_LIMIT,
          offset: 0,
        },
      })

      return foods
    } catch (error) {
      throw toApiError(error)
    }
  },
}
