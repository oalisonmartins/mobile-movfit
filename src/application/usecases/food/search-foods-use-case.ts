import type { FoodRepository } from "@/shared/contracts/repositories/food-repository"
import type { Food } from "@/shared/types/diet"

export class SearchFoodsUseCase {
  constructor(
    private readonly foodRepository: Pick<FoodRepository, "searchFoods">,
  ) {}

  execute(term: string): Promise<Food[]> {
    return this.foodRepository.searchFoods(term)
  }
}
