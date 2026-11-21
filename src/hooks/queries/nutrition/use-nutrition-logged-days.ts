import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { nutritionService } from "@/services/nutrition-service"

export const useNutritionLoggedDays = (from: string, to: string) =>
  useQuery({
    queryKey: keys.nutritions.loggedDays(from, to),
    queryFn: () => nutritionService.getLoggedDays(from, to),
  })
