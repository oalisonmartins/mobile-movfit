import type { Food } from "@/shared/contracts/diet"

export interface FoodsResponse {
  foods: Food[]
}

export interface FoodResponse {
  food: Food
}
