import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class ActivateDietService {
  async execute(dietId: string): Promise<void> {
    try {
      await protectedApi.patch<void>(`/diets/me/${dietId}/activate`)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
