import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/hydration"
import { HydrationEntry } from "@/types/hydration-entry"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  hydrationEntry: HydrationEntry
}

interface ApiResponse {
  hydrationEntry: HydrationEntry
}

export const useUndoHydrationEntryDeletion = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const {
          data: { hydrationEntry },
        } = await protectedApi.post<ApiResponse>("/hydration-entries/me", {
          amountInMl: input.hydrationEntry.amountConsumedInMl,
          consumedAt: input.hydrationEntry.consumedAt,
        })

        return hydrationEntry
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSettled: invalidate,
  })
}
