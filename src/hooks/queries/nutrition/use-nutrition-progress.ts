import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { nutritionService } from "@/services/nutrition-service"

export type { NutritionProgressItem } from "@/types/nutrition-progress"

export const useNutritionProgress = (date: string) =>
  useQuery({
    queryKey: keys.nutritions.progress(date),
    queryFn: () => nutritionService.getProgress(date),
  })
