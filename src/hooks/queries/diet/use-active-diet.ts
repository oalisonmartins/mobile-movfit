import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"

export const useActiveDiet = () =>
  useQuery({
    queryKey: keys.diets.active(),
    queryFn: dietService.getActive,
  })
