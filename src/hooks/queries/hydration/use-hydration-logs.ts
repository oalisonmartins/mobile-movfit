import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { HydrationLogWithEntries } from "@/types/hydration-log"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  hydrationLogs: HydrationLogWithEntries[]
}

export const useHydrationLogs = (from: string, to: string) => {
  return useQuery({
    queryKey: keys.hydrations.logs(from, to),
    queryFn: async () => {
      try {
        const {
          data: { hydrationLogs },
        } = await protectedApi.get<ApiResponse>("/hydration-logs/me", {
          params: { from, to },
        })

        return hydrationLogs
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
}
