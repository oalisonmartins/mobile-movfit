import { ApiError } from "@/api/errors"
import type { BodyMeasurementSite } from "@/enums/body-measurement"
import { protectedApi } from "@/lib/axios/protected-api"
import type {
  BodyMeasurementLog,
  BodyMeasurementsEvolution,
  CreateBodyMeasurementLogInput,
  SuggestedMuscles,
} from "@/types/body-measurement"
import { toApiError } from "@/utils/api/to-api-error"

interface BodyMeasurementLogResponse {
  bodyMeasurementLog: BodyMeasurementLog
}

interface BodyMeasurementEvolutionResponse {
  bodyMeasurementEvolution: BodyMeasurementsEvolution
}

const NOT_FOUND_STATUS = 404

export const bodyMeasurementService = {
  create: async (input: CreateBodyMeasurementLogInput) => {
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
  },
  getLatest: async () => {
    try {
      const {
        data: { bodyMeasurementLog },
      } = await protectedApi.get<BodyMeasurementLogResponse>(
        "/body-measurements/logs/me/latest",
      )

      return bodyMeasurementLog
    } catch (error) {
      const apiError = toApiError(error)

      if (apiError instanceof ApiError && apiError.status === NOT_FOUND_STATUS)
        return null

      throw apiError
    }
  },
  getSuggestedMuscles: async () => {
    try {
      const {
        data: { suggestedMuscles },
      } = await protectedApi.get<SuggestedMuscles>(
        "/body-measurements/me/suggested-muscles",
      )

      return suggestedMuscles
    } catch (error) {
      throw toApiError(error)
    }
  },
  getEvolution: async (sites: BodyMeasurementSite[], from?: string) => {
    const params = new URLSearchParams()

    for (const site of sites) {
      params.append("sites", site)
    }

    if (from) params.append("from", from)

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
  },
}
