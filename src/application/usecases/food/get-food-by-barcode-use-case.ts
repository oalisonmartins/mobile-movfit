import type { FoodRepository } from "@/shared/contracts/repositories/food-repository"
import type { Food } from "@/shared/types/diet"

export class GetFoodByBarcodeUseCase {
  constructor(
    private readonly foodRepository: Pick<FoodRepository, "getFoodByBarcode">,
  ) {}

  execute(barcode: string): Promise<Food> {
    return this.foodRepository.getFoodByBarcode(barcode)
  }
}
