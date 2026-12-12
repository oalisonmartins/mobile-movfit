import type { MacroTarget } from "@/domain/types/macro-target"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetMacroTargetService {
  async execute(): Promise<MacroTarget> {
    try {
      const { data } = await protectedApi.get<MacroTarget>("/macro-targets/me")

      return data
    } catch (error) {
      throw toApiError(error)
    }
  }
}
