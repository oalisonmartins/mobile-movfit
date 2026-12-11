import { protectedApi } from "@/lib/axios/protected-api"
import type {
  MacroTarget,
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/types/macro-target"
import { toApiError } from "@/utils/api/to-api-error"

interface MacroTargetSettingsResponse {
  settings: MacroTargetSettings
}

export const macroTargetService = {
  getMine: async () => {
    try {
      const { data } = await protectedApi.get<MacroTarget>("/macro-targets/me")

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  updateSettings: async (input: UpdateMacroTargetSettingsInput) => {
    try {
      const {
        data: { settings },
      } = await protectedApi.patch<MacroTargetSettingsResponse>(
        "/macro-targets/me/settings",
        input,
      )

      return settings
    } catch (error) {
      throw toApiError(error)
    }
  },
  acceptSuggestion: async (suggestionId: string) => {
    try {
      const { data } = await protectedApi.post<MacroTarget>(
        `/macro-targets/me/suggestions/${suggestionId}/accept`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  rejectSuggestion: async (suggestionId: string) => {
    try {
      await protectedApi.post<void>(
        `/macro-targets/me/suggestions/${suggestionId}/reject`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  },
}
