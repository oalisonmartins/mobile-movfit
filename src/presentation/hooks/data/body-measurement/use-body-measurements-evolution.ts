import { useQuery } from "@tanstack/react-query"
import type { BodyMeasurementSite } from "@/domain/enums/body-measurement"
import { GetBodyMeasurementsEvolutionService } from "@/infrastructure/http/services/body-measurement/get-body-measurements-evolution-service"
import { keys } from "@/infrastructure/lib/query/keys"

export const useBodyMeasurementsEvolution = (
  sites: BodyMeasurementSite[],
  from?: string,
) => {
  return useQuery({
    queryKey: keys.bodyMeasurements.evolution(sites, from),
    queryFn: () =>
      new GetBodyMeasurementsEvolutionService().execute({ sites, from }),
    placeholderData: previous => previous,
  })
}
