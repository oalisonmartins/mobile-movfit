import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteDietService {
  async execute(dietId: string): Promise<void> {
    try {
      await protectedApi.delete<void>(`/diets/me/${dietId}`)
    } catch (error) {
      throw toApiError(error)
    }
  }
}
