import { useQuery } from "@tanstack/react-query"
import { GetNutritionLoggedDaysService } from "@/infrastructure/http/services/nutrition/get-nutrition-logged-days-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useNutritionLoggedDays = (from: string, to: string) =>
  useQuery({
    queryKey: keys.nutritions.loggedDays(from, to),
    queryFn: () => new GetNutritionLoggedDaysService().execute({ from, to }),
  })
