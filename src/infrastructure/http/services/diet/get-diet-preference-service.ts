import type { DietPreference } from "@/domain/types/diet"
import type { DietPreferenceResponse } from "@/infrastructure/http/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetDietPreferenceService {
  async execute(): Promise<DietPreference> {
    try {
      const {
        data: { dietPreference },
      } = await protectedApi.get<DietPreferenceResponse>("/diet-preferences/me")

      return dietPreference
    } catch (error) {
      throw toApiError(error)
    }
  }
}
