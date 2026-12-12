import type { Food } from "@/domain/types/diet"
import type { FoodResponse } from "@/infrastructure/http/types/food"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetFoodByBarcodeService {
  async execute(barcode: string): Promise<Food> {
    try {
      const {
        data: { food },
      } = await protectedApi.get<FoodResponse>(
        `/foods/barcode/${encodeURIComponent(barcode)}`,
      )

      return food
    } catch (error) {
      throw toApiError(error)
    }
  }
}
