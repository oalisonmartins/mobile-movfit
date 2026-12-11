import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { invalidate, patchProgress } from "@/lib/query/optimistic/hydration"
import { rollback } from "@/lib/query/optimistic/rollback"
import { hydrationService } from "@/services/hydration-service"
import type { HydrationEntry } from "@/types/hydration-entry"

interface Input {
  hydrationEntry: HydrationEntry
}

export const useDeleteHydrationEntry = () => {
  return useMutation({
    mutationFn: ({ hydrationEntry }: Input) =>
      hydrationService.deleteEntry(hydrationEntry),
    onMutate: async ({ hydrationEntry }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      return patchProgress(-hydrationEntry.amountConsumed)
    },
    onError: (_error, _input, snapshot) => rollback(snapshot),
    onSettled: invalidate,
  })
}
