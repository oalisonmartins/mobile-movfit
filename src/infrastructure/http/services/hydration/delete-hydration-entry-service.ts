import type { HydrationEntry } from "@/domain/types/hydration-entry"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class DeleteHydrationEntryService {
  async execute({ id, hydrationLogId }: HydrationEntry): Promise<void> {
    try {
      await protectedApi.delete<void>(
        `/hydration-logs/me/${hydrationLogId}/entries/${id}`,
      )
    } catch (error) {
      throw toApiError(error)
    }
  }
}
