import type { UpdateDietPreferenceInput } from "@/domain/types/diet"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateDietPreferenceService {
  async execute(input: UpdateDietPreferenceInput): Promise<void> {
    try {
      await protectedApi.patch<void>("/diet-preferences/me", input)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
