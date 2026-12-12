import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class RejectMacroTargetSuggestionService {
  async execute(suggestionId: string): Promise<void> {
    try {
      await protectedApi.post<void>(
        `/macro-targets/me/suggestions/${suggestionId}/reject`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
