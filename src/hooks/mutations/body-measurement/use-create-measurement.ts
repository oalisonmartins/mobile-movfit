import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import {
  BodyMeasurementLog,
  CreateBodyMeasurementLogInput,
} from "@/types/body-measurement"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  bodyMeasurementLog: BodyMeasurementLog
}

export const useCreateMeasurement = () => {
  return useMutation({
    mutationFn: async (input: CreateBodyMeasurementLogInput) => {
      try {
        const {
          data: { bodyMeasurementLog },
        } = await protectedApi.post<ApiResponse>(
          "/body-measurements/logs",
          input,
        )

        return bodyMeasurementLog
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.bodyMeasurements.all() }),
  })
}
