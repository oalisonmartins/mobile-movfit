import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, patchProgress } from "@/lib/query/optimistic/hydration"
import { rollback } from "@/lib/query/optimistic/rollback"
import { HydrationEntry } from "@/types/hydration-entry"
import { toApiError } from "@/utils/to-api-error"

interface Input {
  amountInMl: number
}

interface ApiResponse {
  hydrationEntry: HydrationEntry
}

export const useCreateHydrationEntry = () => {
  return useMutation({
    mutationFn: async (input: Input) => {
      try {
        const {
          data: { hydrationEntry },
        } = await protectedApi.post<ApiResponse>("/hydration-entries/me", {
          amountInMl: input.amountInMl,
        })

        return hydrationEntry
      } catch (err) {
        throw toApiError(err)
      }
    },
    onMutate: async ({ amountInMl }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      return patchProgress(amountInMl)
    },
    onError: (_e, _v, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
}
