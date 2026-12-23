import type { Food } from "@/shared/types/diet"

export interface FoodRepository {
  getFoodByBarcode(barcode: string): Promise<Food>
  searchFoods(term: string): Promise<Food[]>
}
