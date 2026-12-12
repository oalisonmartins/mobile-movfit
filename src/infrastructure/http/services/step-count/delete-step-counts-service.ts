import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteStepCountsService {
  async execute(): Promise<void> {
    try {
      await protectedApi.delete<void>("/step-counts/me")
    } catch (error) {
      throw toApiError(error)
    }
  }
}
