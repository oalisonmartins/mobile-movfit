import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/hydration"
import { hydrationService } from "@/services/hydration-service"
import type { HydrationEntry } from "@/types/hydration-entry"

interface Input {
  hydrationEntry: HydrationEntry
}

export const useUndoHydrationEntryDeletion = () => {
  return useMutation({
    mutationFn: ({ hydrationEntry }: Input) =>
      hydrationService.createEntry({
        amount: hydrationEntry.amountConsumed,
        consumedAt: hydrationEntry.consumedAt,
      }),
    onSettled: invalidate,
  })
}
