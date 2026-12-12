import { useQuery } from "@tanstack/react-query"
import { GetSuggestedMusclesService } from "@/infrastructure/http/services/body-measurement/get-suggested-muscles-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useSuggestedMuscles = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.suggested(),
    queryFn: () => new GetSuggestedMusclesService().execute(),
    staleTime: Number.POSITIVE_INFINITY,
  })
}
