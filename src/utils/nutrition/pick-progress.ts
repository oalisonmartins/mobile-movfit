import type { NutritionProgressKey } from "@/enums/nutrition"
import type { NutritionProgress } from "@/types/nutrition-progress"

export const pickProgress = (
  nutritionProgress: NutritionProgress | undefined,
  nutritionProgressKey: NutritionProgressKey,
) => {
  return nutritionProgress?.items.find(
    item => item.key === nutritionProgressKey,
  )
}
