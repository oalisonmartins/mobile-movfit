import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"

export const useDietMeals = (dietId: string) =>
  useQuery({
    queryKey: keys.diets.meals(dietId),
    enabled: dietId.length > 0,
    queryFn: () => dietService.getMeals(dietId),
  })
