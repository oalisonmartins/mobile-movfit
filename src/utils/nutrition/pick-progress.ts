import { NutritionProgressKey } from "@/enums/nutrition"
import { NutritionProgressItem } from "@/hooks/queries/nutrition/use-nutrition-progress"

export const pickProgress = (
  nutritionProgressItem: NutritionProgressItem[] | undefined,
  nutritionProgressKey: NutritionProgressKey,
) => {
  return nutritionProgressItem?.find(item => item.key === nutritionProgressKey)
}
