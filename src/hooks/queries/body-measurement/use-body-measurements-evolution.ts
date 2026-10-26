import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { BodyMeasurementSite } from "@/enums/body-measurement"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { BodyMeasurementsEvolution } from "@/types/body-measurement"

interface ApiResponse {
  bodyMeasurementEvolution: BodyMeasurementsEvolution
}

export const useBodyMeasurementsEvolution = (sites: BodyMeasurementSite[], from?: string) => {
  return useQuery({
    queryKey: keys.bodyMeasurements.evolution(sites, from),
    queryFn: async () => {
      const params = new URLSearchParams()

      for (const site of sites) {
        params.append("sites", site)
      }

      if (from) {
        params.append("from", from)
      }

      try {
        const {
          data: { bodyMeasurementEvolution },
        } = await protectedApi.get<ApiResponse>(`/body-measurements/me/evolution?${params.toString()}`)

        return bodyMeasurementEvolution
      } catch (err) {
        throw toApiError(err)
      }
    },
    placeholderData: previous => previous,
  })
}
