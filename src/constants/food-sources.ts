import type { FoodSource } from "@/domain/enums/food"

export const FOOD_SOURCE_LABELS: Record<FoodSource, string> = {
  OPENFOODFACTS: "Open Food Facts",
  TACO: "TACO",
  USDA: "USDA",
}
