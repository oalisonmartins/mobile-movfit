import type { HydrationLogWithEntries } from "@/domain/types/hydration-log"
import type {
  GetHydrationLogsInput,
  HydrationLogsResponse,
} from "@/infrastructure/http/types/hydration"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetHydrationLogsService {
  async execute({
    from,
    to,
  }: GetHydrationLogsInput): Promise<HydrationLogWithEntries[]> {
    try {
      const {
        data: { hydrationLogs },
      } = await protectedApi.get<HydrationLogsResponse>("/hydration-logs/me", {
        params: { from, to },
      })

      return hydrationLogs
    } catch (error) {
      throw toApiError(error)
    }
  }
}
