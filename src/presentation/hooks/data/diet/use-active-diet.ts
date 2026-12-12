import { useQuery } from "@tanstack/react-query"
import { GetActiveDietService } from "@/infrastructure/http/services/diet/get-active-diet-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useActiveDiet = () =>
  useQuery({
    queryKey: keys.diets.active(),
    queryFn: () => new GetActiveDietService().execute(),
  })
