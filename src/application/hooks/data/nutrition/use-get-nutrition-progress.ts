import { useQuery } from "@tanstack/react-query"
import { nutritionController } from "@/application/controllers/nutrition-controller"
import { keys } from "@/application/lib/query/keys"

export type { NutritionProgressItem } from "@/shared/contracts/nutrition"

export function useGetNutritionProgress(date: string) {
  return useQuery({
    queryKey: keys.nutritions.progress(date),
    queryFn: () => {
      return nutritionController.getNutritionProgress(date)
    },
  })
}
