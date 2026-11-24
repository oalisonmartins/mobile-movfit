import { protectedApi } from "@/lib/axios/protected-api"
import type { HydrationEntry } from "@/types/hydration-entry"
import type { HydrationLogWithEntries } from "@/types/hydration-log"
import type { HydrationProgress } from "@/types/hydration-progress"
import { toApiError } from "@/utils/api/to-api-error"

interface HydrationLogsResponse {
  hydrationLogs: HydrationLogWithEntries[]
}

interface HydrationEntryResponse {
  hydrationEntry: HydrationEntry
}

interface CreateHydrationEntryInput {
  amount: number
  consumedAt?: string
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
  createEntry: async ({ amount, consumedAt }: CreateHydrationEntryInput) => {
    try {
      const {
        data: { hydrationEntry },
      } = await protectedApi.post<HydrationEntryResponse>(
        "/hydration-entries/me",
        { amount, consumedAt },
      )

      return hydrationEntry
    } catch (error) {
      throw toApiError(error)
    }
  },
  deleteEntry: async (hydrationEntry: HydrationEntry) => {
    try {
      await protectedApi.delete<void>("/hydration-entries/me", {
        params: {
          hydrationEntryId: hydrationEntry.id,
          hydrationLogId: hydrationEntry.hydrationLogId,
        },
      })
    } catch (error) {
      throw toApiError(error)
    }
  },
}
