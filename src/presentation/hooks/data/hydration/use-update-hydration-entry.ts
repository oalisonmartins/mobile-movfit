import { useMutation } from "@tanstack/react-query"
import type { HydrationEntry } from "@/domain/types/hydration-entry"
import { UpdateHydrationEntryService } from "@/infrastructure/http/services/hydration/update-hydration-entry-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  changeEntryAmount,
  invalidate,
} from "@/infrastructure/lib/query/optimistic/hydration"

interface Input {
  hydrationEntry: HydrationEntry
  amount: number
}

export const useUpdateHydrationEntry = () => {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: ({ hydrationEntry, amount }: Input) =>
      new UpdateHydrationEntryService().execute({
        hydrationEntryId: hydrationEntry.id,
        hydrationLogId: hydrationEntry.hydrationLogId,
        amount,
      }),
    onMutate: async ({ hydrationEntry, amount }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      changeEntryAmount(hydrationEntry, amount)
    },
    onError: (_error, { hydrationEntry, amount }) =>
      changeEntryAmount(
        { id: hydrationEntry.id, amountConsumed: amount },
        hydrationEntry.amountConsumed,
      ),
    onSettled: invalidate,
  })
}
