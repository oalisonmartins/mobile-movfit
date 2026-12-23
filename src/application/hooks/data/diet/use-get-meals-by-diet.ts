import { type UseQueryResult, useQueries } from "@tanstack/react-query"
import type { DietMeal, DietSummary } from "@/shared/contracts/diet"
import { dietMealsOptions } from "./use-get-diet-meals"

export function useGetMealsByDiet<T>(
  diets: DietSummary[],
  combine: (results: UseQueryResult<DietMeal[]>[]) => T,
) {
  return useQueries({
    queries: diets.map(diet => {
      return dietMealsOptions(diet.id)
    }),
    combine,
  })
}
