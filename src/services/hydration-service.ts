import { protectedApi } from "@/lib/axios/protected-api"
import type { HydrationLogWithEntries } from "@/types/hydration-log"
import type { HydrationProgress } from "@/types/hydration-progress"
import { toApiError } from "@/utils/to-api-error"

interface HydrationLogsResponse {
  hydrationLogs: HydrationLogWithEntries[]
}

export const hydrationService = {
  getProgress: async (date: string) => {
    try {
      const { data } = await protectedApi.get<HydrationProgress>(
        "/hydration-logs/me/progress",
        { params: { date } },
      )

      return data
    } catch (error) {
      throw toApiError(error)
    }
  },
  getLogs: async (from: string, to: string) => {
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
  },
}
