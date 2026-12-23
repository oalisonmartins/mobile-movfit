import { useMutation } from "@tanstack/react-query"
import { hydrationController } from "@/application/controllers/hydration-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  changeEntryAmount,
  invalidate,
} from "@/application/lib/query/optimistic/hydration"
import type { HydrationEntry } from "@/shared/contracts/hydration"

interface Input {
  hydrationEntry: HydrationEntry
  amount: number
}

export function useUpdateHydrationEntry() {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: ({ hydrationEntry, amount }: Input) => {
      return hydrationController.updateHydrationEntry({
        hydrationEntryId: hydrationEntry.id,
        hydrationLogId: hydrationEntry.hydrationLogId,
        amount,
      })
    },
    onMutate: async ({ hydrationEntry, amount }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      changeEntryAmount(hydrationEntry, amount)
    },
    onError: (_error, { hydrationEntry, amount }) => {
      changeEntryAmount(
        { id: hydrationEntry.id, amountConsumed: amount },
        hydrationEntry.amountConsumed,
      )
    },
    onSettled: invalidate,
  })
}
