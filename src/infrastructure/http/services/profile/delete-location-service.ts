import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteLocationService {
  async execute(): Promise<void> {
    try {
      await protectedApi.delete<void>("/profiles/me/location")
    } catch (error) {
      throw toApiError(error)
    }
  }
}
