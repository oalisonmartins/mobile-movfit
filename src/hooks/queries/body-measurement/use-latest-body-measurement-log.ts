import { useQuery } from "@tanstack/react-query"
import { ApiError, toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { BodyMeasurementLog } from "@/types/body-measurement"

interface ApiResponse {
  bodyMeasurementLog: BodyMeasurementLog
}

export const useLatestBodyMeasurementLog = () => {
  return useQuery({
    queryKey: keys.bodyMeasurements.latest(),
    queryFn: async () => {
      try {
        const {
          data: { bodyMeasurementLog },
        } = await protectedApi.get<ApiResponse>("/body-measurements/logs/me/latest")

        return bodyMeasurementLog
      } catch (err) {
        const error = toApiError(err)

        if (error instanceof ApiError && error.status === 404) {
          return null
        }

        throw error
      }
    },
  })
}
