import { queryOptions, useQuery } from "@tanstack/react-query"
import { dietController } from "@/application/controllers/diet-controller"
import { keys } from "@/application/lib/query/keys"

export function dietMealsOptions(dietId: string) {
  return queryOptions({
    queryKey: keys.diets.meals(dietId),
    queryFn: () => {
      return dietController.getDietMeals(dietId)
    },
  })
}

export function useGetDietMeals(dietId: string) {
  return useQuery({
    ...dietMealsOptions(dietId),
    enabled: dietId.length > 0,
  })
}
