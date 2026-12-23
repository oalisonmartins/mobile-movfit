import { minutesToMilliseconds } from "date-fns"
import { protectedApi } from "@/application/lib/protected-api"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { GetFoodByBarcodeUseCase } from "@/application/usecases/food/get-food-by-barcode-use-case"
import { SearchFoodsUseCase } from "@/application/usecases/food/search-foods-use-case"
import { HttpFoodRepository } from "@/infrastructure/http/repositories/food-repository"
import type { Food } from "@/shared/types/diet"

export class FoodController {
  constructor(
    private readonly getFoodByBarcodeUseCase: Pick<
      GetFoodByBarcodeUseCase,
      "execute"
    >,
    private readonly searchFoodsUseCase: Pick<SearchFoodsUseCase, "execute">,
  ) {}

  getFoodByBarcode(barcode: string): Promise<Food> {
    return this.getFoodByBarcodeUseCase.execute(barcode)
  }

  searchFoods(term: string): Promise<Food[]> {
    return this.searchFoodsUseCase.execute(term)
  }

  fetchFoodByBarcode(barcode: string) {
    return queryClient.query({
      queryKey: keys.foods.barcode(barcode),
      queryFn: () => {
        return this.getFoodByBarcode(barcode)
      },
      staleTime: minutesToMilliseconds(30),
    })
  }
}

const foodRepository = new HttpFoodRepository(protectedApi)
export const foodController = new FoodController(
  new GetFoodByBarcodeUseCase(foodRepository),
  new SearchFoodsUseCase(foodRepository),
)
