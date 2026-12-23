import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type {
  BodyMeasurementEvolutionResponse,
  BodyMeasurementLogResponse,
} from "@/infrastructure/http/types/body-measurement"
import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
  CreateBodyMeasurementLogInput,
  SuggestedMuscles,
} from "@/shared/contracts/body-measurement"
import type { GetBodyMeasurementsEvolutionInput } from "@/shared/contracts/inputs/body-measurement"
import type { BodyMeasurementRepository } from "@/shared/contracts/repositories/body-measurement-repository"
import { ApiError } from "@/shared/errors/api-error"

const NOT_FOUND_STATUS = 404

export class HttpBodyMeasurementRepository
  implements BodyMeasurementRepository
{
  constructor(private readonly api: AxiosInstance) {}

  async createBodyMeasurementLog(
    input: CreateBodyMeasurementLogInput,
  ): Promise<BodyMeasurementLog> {
    try {
      const {
        data: { bodyMeasurementLog },
      } = await this.api.post<BodyMeasurementLogResponse>(
        "/body-measurements/logs",
        input,
      )

      return bodyMeasurementLog
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getBodyMeasurementsEvolution({
    sites,
    from,
  }: GetBodyMeasurementsEvolutionInput): Promise<BodyMeasurementsEvolution> {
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
      } = await this.api.get<BodyMeasurementEvolutionResponse>(
        `/body-measurements/me/evolution?${params.toString()}`,
      )

      return bodyMeasurementEvolution
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getLatestBodyMeasurementLog(): Promise<BodyMeasurementLog | null> {
    try {
      const {
        data: { bodyMeasurementLog },
      } = await this.api.get<BodyMeasurementLogResponse>(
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

  async getSuggestedMuscles(): Promise<SuggestedMuscles["suggestedMuscles"]> {
    try {
      const {
        data: { suggestedMuscles },
      } = await this.api.get<SuggestedMuscles>(
        "/body-measurements/me/suggested-muscles",
      )

      return suggestedMuscles
    } catch (error) {
      throw toApiError(error)
    }
  }
}
