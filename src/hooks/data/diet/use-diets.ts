import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"

export const useDiets = () =>
  useQuery({
    queryKey: keys.diets.list(),
    queryFn: dietService.getAll,
  })
