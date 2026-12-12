import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteHealthProfileService {
  async execute(): Promise<void> {
    try {
      await protectedApi.delete<void>("/health-profiles/me")
    } catch (error) {
      throw toApiError(error)
    }
  }
}
