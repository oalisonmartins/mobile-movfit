import { useQuery } from "@tanstack/react-query"
import type { BodyMeasurementSite } from "@/application/adapters/body-measurement"
import { bodyMeasurementController } from "@/application/controllers/body-measurement-controller"
import { keys } from "@/application/lib/query/keys"

export function useGetBodyMeasurementsEvolution(
  sites: BodyMeasurementSite[],
  from?: string,
) {
  return useQuery({
    queryKey: keys.bodyMeasurements.evolution(sites, from),
    queryFn: () => {
      return bodyMeasurementController.getBodyMeasurementsEvolution({
        sites,
        from,
      })
    },
    placeholderData: previous => {
      return previous
    },
  })
}
