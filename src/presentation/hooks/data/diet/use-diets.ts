import { useQuery } from "@tanstack/react-query"
import { GetDietsService } from "@/infrastructure/http/services/diet/get-diets-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useDiets = () =>
  useQuery({
    queryKey: keys.diets.list(),
    queryFn: () => new GetDietsService().execute(),
  })
