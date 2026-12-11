import { useMutation } from "@tanstack/react-query"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
  replaceEntry,
} from "@/lib/query/optimistic/hydration"
import { hydrationService } from "@/services/hydration-service"

interface Input {
  amount: number
  consumedAt?: string
}

export const useCreateHydrationEntry = () => {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: hydrationService.createEntry,
    onMutate: async ({ amount, consumedAt }: Input) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      const optimisticId = `optimistic-${Date.now()}`

      insertEntry({
        id: optimisticId,
        userId: "",
        hydrationLogId: "",
        amountConsumed: amount,
        consumedAt: consumedAt ?? new Date().toISOString(),
      })

      return { optimisticId }
    },
    onSuccess: (hydrationEntry, _input, context) =>
      replaceEntry(context.optimisticId, hydrationEntry),
    onError: (_error, { amount }, context) => {
      if (context)
        removeEntry({ id: context.optimisticId, amountConsumed: amount })
    },
    onSettled: invalidate,
  })
}
