import type { BodyMeasurementLog } from "@/domain/types/body-measurement"
import { ApiError } from "@/infrastructure/http/errors/api-error"
import type { BodyMeasurementLogResponse } from "@/infrastructure/http/types/body-measurement"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

const NOT_FOUND_STATUS = 404

export class GetLatestBodyMeasurementLogService {
  async execute(): Promise<BodyMeasurementLog | null> {
    try {
      const {
        data: { bodyMeasurementLog },
      } = await protectedApi.get<BodyMeasurementLogResponse>(
        "/body-measurements/logs/me/latest",
      )

      return bodyMeasurementLog
    } catch (error) {
      const apiError = toApiError(error)

      if (
        apiError instanceof ApiError &&
        apiError.status === NOT_FOUND_STATUS
      ) {
        return null
      }

      throw apiError
    }
  }
}
