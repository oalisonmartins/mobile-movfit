import { useQuery } from "@tanstack/react-query"
import { GetDietMealsService } from "@/infrastructure/http/services/diet/get-diet-meals-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useDietMeals = (dietId: string) =>
  useQuery({
    queryKey: keys.diets.meals(dietId),
    enabled: dietId.length > 0,
    queryFn: () => new GetDietMealsService().execute(dietId),
  })
