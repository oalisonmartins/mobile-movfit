import { useQuery } from "@tanstack/react-query"
import { nutritionController } from "@/application/controllers/nutrition-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetNutritionLoggedDays(from: string, to: string) {
  return useQuery({
    queryKey: keys.nutritions.loggedDays(from, to),
    queryFn: () => {
      return nutritionController.getNutritionLoggedDays({ from, to })
    },
  })
}
