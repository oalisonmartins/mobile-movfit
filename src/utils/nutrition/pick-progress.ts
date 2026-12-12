import type { NutritionProgressKey } from "@/domain/enums/nutrition"
import type { NutritionProgress } from "@/domain/types/nutrition-progress"

export const pickProgress = (
  nutritionProgress: NutritionProgress | undefined,
  nutritionProgressKey: NutritionProgressKey,
) => {
  return nutritionProgress?.items.find(
    item => item.key === nutritionProgressKey,
  )
}
