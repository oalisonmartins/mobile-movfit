import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, patchProgress } from "@/lib/query/optimistic/hydration"
import { rollback } from "@/lib/query/optimistic/rollback"
import { HydrationEntry } from "@/types/hydration-entry"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  hydrationEntry: HydrationEntry
}

export const useDeleteHydrationEntry = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        await protectedApi.delete<void>("/hydration-entries/me", {
          params: {
            hydrationEntryId: input.hydrationEntry.id,
            hydrationLogId: input.hydrationEntry.hydrationLogId,
          },
        })
      } catch (error) {
        throw toApiError(error)
      }
    },
    onMutate: async ({ hydrationEntry }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      return patchProgress(-hydrationEntry.amountConsumedInMl)
    },
    onError: (_e, _v, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
}
