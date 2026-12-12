import { useQuery } from "@tanstack/react-query"
import { GetDietService } from "@/infrastructure/http/services/diet/get-diet-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useDiet = (dietId: string) =>
  useQuery({
    queryKey: keys.diets.detail(dietId),
    enabled: dietId.length > 0,
    queryFn: () => new GetDietService().execute(dietId),
  })
