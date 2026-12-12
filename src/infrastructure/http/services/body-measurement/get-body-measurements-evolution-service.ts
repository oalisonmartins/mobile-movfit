import type { BodyMeasurementsEvolution } from "@/domain/types/body-measurement"
import type {
  BodyMeasurementEvolutionResponse,
  GetBodyMeasurementsEvolutionInput,
} from "@/infrastructure/http/types/body-measurement"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetBodyMeasurementsEvolutionService {
  async execute({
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
      } = await protectedApi.get<BodyMeasurementEvolutionResponse>(
        `/body-measurements/me/evolution?${params.toString()}`,
      )

      return bodyMeasurementEvolution
    } catch (error) {
      throw toApiError(error)
    }
  }
}
