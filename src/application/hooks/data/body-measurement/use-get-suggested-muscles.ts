import { useQuery } from "@tanstack/react-query"
import { bodyMeasurementController } from "@/application/controllers/body-measurement-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetSuggestedMuscles() {
  return useQuery({
    queryKey: keys.bodyMeasurements.suggested(),
    queryFn: () => {
      return bodyMeasurementController.getSuggestedMuscles()
    },
    staleTime: Number.POSITIVE_INFINITY,
  })
}
