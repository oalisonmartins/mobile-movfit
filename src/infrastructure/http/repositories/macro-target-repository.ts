import type { AxiosInstance } from "axios"
import { toApiError } from "@/infrastructure/helpers/api/to-api-error"
import type { MacroTargetSettingsResponse } from "@/infrastructure/http/types/macro-target"
import type {
  MacroTarget,
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/shared/contracts/macro-target"
import type { MacroTargetRepository } from "@/shared/contracts/repositories/macro-target-repository"

export class HttpMacroTargetRepository implements MacroTargetRepository {
  constructor(private readonly api: AxiosInstance) {}

  async acceptMacroTargetSuggestion(
    suggestionId: string,
  ): Promise<MacroTarget> {
    try {
      const { data } = await this.api.post<MacroTarget>(
        `/macro-targets/me/suggestions/${suggestionId}/accept`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }

  async getMacroTarget(): Promise<MacroTarget> {
    try {
      const { data } = await this.api.get<MacroTarget>("/macro-targets/me")

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }

  async rejectMacroTargetSuggestion(suggestionId: string): Promise<void> {
    try {
      await this.api.post<void>(
        `/macro-targets/me/suggestions/${suggestionId}/reject`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }

  async updateMacroTargetSettings(
    input: UpdateMacroTargetSettingsInput,
  ): Promise<MacroTargetSettings> {
    try {
      const {
        data: { settings },
      } = await this.api.patch<MacroTargetSettingsResponse>(
        "/macro-targets/me/settings",
        input,
      )

      return settings
    } catch (error) {
      throw toApiError(error)
    }
  }
}
