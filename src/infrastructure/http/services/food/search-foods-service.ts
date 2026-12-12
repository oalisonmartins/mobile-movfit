import type { Food } from "@/domain/types/diet"
import type { FoodsResponse } from "@/infrastructure/http/types/food"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

const SEARCH_LIMIT = 50

export class SearchFoodsService {
  async execute(term: string): Promise<Food[]> {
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
  }
}
