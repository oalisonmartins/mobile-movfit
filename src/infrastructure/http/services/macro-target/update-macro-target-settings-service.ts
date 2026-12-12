import type {
  MacroTargetSettings,
  UpdateMacroTargetSettingsInput,
} from "@/domain/types/macro-target"
import type { MacroTargetSettingsResponse } from "@/infrastructure/http/types/macro-target"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateMacroTargetSettingsService {
  async execute(
    input: UpdateMacroTargetSettingsInput,
  ): Promise<MacroTargetSettings> {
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
  }
}
