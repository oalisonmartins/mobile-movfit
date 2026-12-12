import type { UpdateHydrationEntryInput } from "@/infrastructure/http/types/hydration"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class UpdateHydrationEntryService {
  async execute({
    hydrationEntryId,
    hydrationLogId,
    amount,
  }: UpdateHydrationEntryInput): Promise<void> {
    try {
      await protectedApi.patch<void>(
        `/hydration-logs/me/${hydrationLogId}/entries/${hydrationEntryId}`,
        { amount },
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
