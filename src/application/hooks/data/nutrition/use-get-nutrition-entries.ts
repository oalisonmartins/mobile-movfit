import { useQuery } from "@tanstack/react-query"
import { nutritionController } from "@/application/controllers/nutrition-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetNutritionEntries(day: string) {
  return useQuery({
    queryKey: keys.nutritions.entries(day, day),
    queryFn: () => {
      return nutritionController.getNutritionEntriesOfDay(day)
    },
  })
}
