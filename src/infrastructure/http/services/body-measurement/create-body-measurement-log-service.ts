import type {
  BodyMeasurementLog,
  CreateBodyMeasurementLogInput,
} from "@/domain/types/body-measurement"
import type { BodyMeasurementLogResponse } from "@/infrastructure/http/types/body-measurement"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CreateBodyMeasurementLogService {
  async execute(
    input: CreateBodyMeasurementLogInput,
  ): Promise<BodyMeasurementLog> {
    try {
      const {
        data: { bodyMeasurementLog },
      } = await protectedApi.post<BodyMeasurementLogResponse>(
        "/body-measurements/logs",
        input,
      )

      return bodyMeasurementLog
    } catch (error) {
      throw toApiError(error)
    }
  }
}
