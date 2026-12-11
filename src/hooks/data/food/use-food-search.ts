import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { keys } from "@/lib/query/keys"
import { foodService } from "@/services/food-service"

export const useFoodSearch = (term: string) =>
  useQuery({
    queryKey: keys.foods.search(term),
    queryFn: () => foodService.search(term),
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
