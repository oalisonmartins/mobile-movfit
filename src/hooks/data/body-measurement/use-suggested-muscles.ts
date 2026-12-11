import { useQuery } from "@tanstack/react-query"
import { keys } from "@/lib/query/keys"
import { bodyMeasurementService } from "@/services/body-measurement-service"

export const useSuggestedMuscles = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.suggested(),
    queryFn: bodyMeasurementService.getSuggestedMuscles,
    staleTime: Number.POSITIVE_INFINITY,
  })
}
