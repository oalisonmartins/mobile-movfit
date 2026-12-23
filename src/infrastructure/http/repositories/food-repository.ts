import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  FoodResponse,
  FoodsResponse,
} from "@/infrastructure/http/types/food"
import type { Food } from "@/shared/contracts/diet"
import type { FoodRepository } from "@/shared/contracts/repositories/food-repository"

const SEARCH_LIMIT = 50

export class HttpFoodRepository implements FoodRepository {
  constructor(private readonly api: AxiosInstance) {}

  async getFoodByBarcode(barcode: string): Promise<Food> {
    try {
      const {
        data: { food },
      } = await this.api.get<FoodResponse>(
        `/foods/barcode/${encodeURIComponent(barcode)}`,
      )

      return food
    } catch (error) {
      throw toApiError(error)
    }
  }

  async searchFoods(term: string): Promise<Food[]> {
    try {
      const {
        data: { foods },
      } = await this.api.get<FoodsResponse>("/foods", {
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
