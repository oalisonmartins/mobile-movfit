import { useQuery } from "@tanstack/react-query"
import { toApiError } from "@/api/errors"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { HydrationProgress } from "@/types/hydration-progress"

export const useHydrationProgress = (date: string) =>
  useQuery({
    queryKey: keys.hydrations.progress(date),
    queryFn: async () => {
      try {
        const { data: hydrationProgress } = await protectedApi.get<HydrationProgress>("/hydration-logs/me/progress", {
          params: { date },
        })

        return hydrationProgress
      } catch (err) {
        throw toApiError(err)
      }
    },
  })
