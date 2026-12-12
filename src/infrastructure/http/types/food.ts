import type { Food } from "@/domain/types/diet"

export interface FoodsResponse {
  foods: Food[]
}

export interface FoodResponse {
  food: Food
}
