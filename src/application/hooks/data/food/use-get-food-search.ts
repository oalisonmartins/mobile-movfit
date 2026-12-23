import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { foodController } from "@/application/controllers/food-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetFoodSearch(term: string) {
  return useQuery({
    queryKey: keys.foods.search(term),
    queryFn: () => {
      return foodController.searchFoods(term)
    },
    placeholderData: previous => {
      return previous
    },
    staleTime: minutesToMilliseconds(5),
  })
}
