import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { EmphasizedMuscle } from "@/enums/workout"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { BodyMeasurementEvolution } from "@/types/body-measurement"

interface ApiResponse {
  bodyMeasurementEvolution: BodyMeasurementEvolution
}

export const useMeasurementEvolution = (muscles: EmphasizedMuscle[], from?: string) => {
  return useQuery({
    queryKey: keys.measures.evolution(muscles, from),
    queryFn: async () => {
      const params = new URLSearchParams()

      for (const muscle of muscles) {
        params.append("muscles", muscle)
      }

      if (from) {
        params.append("from", from)
      }

      try {
        const {
          data: { bodyMeasurementEvolution },
        } = await protectedApi.get<ApiResponse>(`/me/body-measurements/evolution?${params.toString()}`)

        return bodyMeasurementEvolution
      } catch (err) {
        throw toApiError(err)
      }
    },
    placeholderData: previous => previous,
  })
}
