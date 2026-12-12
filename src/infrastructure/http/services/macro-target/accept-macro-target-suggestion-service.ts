import type { MacroTarget } from "@/domain/types/macro-target"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class AcceptMacroTargetSuggestionService {
  async execute(suggestionId: string): Promise<MacroTarget> {
    try {
      const { data } = await protectedApi.post<MacroTarget>(
        `/macro-targets/me/suggestions/${suggestionId}/accept`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }
}
