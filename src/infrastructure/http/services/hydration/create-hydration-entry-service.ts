import type { HydrationEntry } from "@/domain/types/hydration-entry"
import type {
  CreateHydrationEntryInput,
  HydrationEntryResponse,
} from "@/infrastructure/http/types/hydration"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class CreateHydrationEntryService {
  async execute({
    amount,
    consumedAt,
  }: CreateHydrationEntryInput): Promise<HydrationEntry> {
    try {
      const {
        data: { hydrationEntry },
      } = await protectedApi.post<HydrationEntryResponse>(
        "/hydration-entries",
        { amount, consumedAt },
      )

      return hydrationEntry
    } catch (error) {
      throw toApiError(error)
    }
  }
}
