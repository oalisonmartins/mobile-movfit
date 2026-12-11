import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { nutritionService } from "@/services/nutrition-service"

export const useNutritionEntries = (day: string) =>
  useQuery({
    queryKey: keys.nutritions.entries(day, day),
    queryFn: () => nutritionService.getEntriesOfDay(day),
  })
