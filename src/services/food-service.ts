import { protectedApi } from "@/lib/axios/protected-api"
import type { Food } from "@/types/diet"
import { toApiError } from "@/utils/api/to-api-error"

const SEARCH_LIMIT = 50

interface FoodsResponse {
  foods: Food[]
}

interface FoodResponse {
  food: Food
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
  getByBarcode: async (barcode: string) => {
    try {
      const {
        data: { food },
      } = await protectedApi.get<FoodResponse>(`/foods/barcode/${barcode}`)

      return food
    } catch (error) {
      throw toApiError(error)
    }
  },
}
