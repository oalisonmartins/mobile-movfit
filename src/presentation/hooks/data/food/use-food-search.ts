import { useQuery } from "@tanstack/react-query"
import { minutesToMilliseconds } from "date-fns"
import { SearchFoodsService } from "@/infrastructure/http/services/food/search-foods-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useFoodSearch = (term: string) =>
  useQuery({
    queryKey: keys.foods.search(term),
    queryFn: () => new SearchFoodsService().execute(term),
    placeholderData: previous => previous,
    staleTime: minutesToMilliseconds(5),
  })
