import { useQuery } from "@tanstack/react-query"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { keys } from "@/lib/query/keys"
import { bodyMeasurementService } from "@/services/body-measurement-service"

export const useBodyMeasurementsEvolution = (
  sites: BodyMeasurementSite[],
  from?: string,
) => {
  return useQuery({
    queryKey: keys.bodyMeasurements.evolution(sites, from),
    queryFn: () => bodyMeasurementService.getEvolution(sites, from),
    placeholderData: previous => previous,
  })
}
