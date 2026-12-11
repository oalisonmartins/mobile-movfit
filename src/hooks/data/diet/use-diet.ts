import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { dietService } from "@/services/diet-service"

export const useDiet = (dietId: string) =>
  useQuery({
    queryKey: keys.diets.detail(dietId),
    enabled: dietId.length > 0,
    queryFn: () => dietService.getById(dietId),
  })
