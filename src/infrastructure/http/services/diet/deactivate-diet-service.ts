import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeactivateDietService {
  async execute(dietId: string): Promise<void> {
    try {
      await protectedApi.patch<void>(`/diets/me/${dietId}/deactivate`)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
