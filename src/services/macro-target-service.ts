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
      const { data } = await protectedApi.get<MacroTarget>("/me/macro-target")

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
        "/me/macro-target/settings",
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
        `/me/macro-target/suggestions/${suggestionId}/accept`,
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  rejectSuggestion: async (suggestionId: string) => {
    try {
      await protectedApi.post<void>(
        `/me/macro-target/suggestions/${suggestionId}/reject`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  },
}
