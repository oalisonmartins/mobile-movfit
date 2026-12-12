import { useQuery } from "@tanstack/react-query"
import { GetNutritionEntriesOfDayService } from "@/infrastructure/http/services/nutrition/get-nutrition-entries-of-day-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useNutritionEntries = (day: string) =>
  useQuery({
    queryKey: keys.nutritions.entries(day, day),
    queryFn: () => new GetNutritionEntriesOfDayService().execute(day),
  })
