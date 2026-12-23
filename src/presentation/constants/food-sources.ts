import type { FoodSource } from "@/application/adapters/food"

export const FOOD_SOURCE_LABELS: Record<FoodSource, string> = {
  OPENFOODFACTS: "Open Food Facts",
  TACO: "TACO",
  USDA: "USDA",
}
