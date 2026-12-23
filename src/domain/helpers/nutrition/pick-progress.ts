import type { NutritionProgressKey } from "@/shared/enums/nutrition"
import type { NutritionProgress } from "@/shared/types/nutrition-progress"

export function pickProgress(
  nutritionProgress: NutritionProgress | undefined,
  nutritionProgressKey: NutritionProgressKey,
) {
  return nutritionProgress?.items.find(item => {
    return item.key === nutritionProgressKey
  })
}
