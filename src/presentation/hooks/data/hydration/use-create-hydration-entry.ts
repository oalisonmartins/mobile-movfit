import { useMutation } from "@tanstack/react-query"
import { CreateHydrationEntryService } from "@/infrastructure/http/services/hydration/create-hydration-entry-service"
import type { CreateHydrationEntryInput } from "@/infrastructure/http/types/hydration"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
  replaceEntry,
} from "@/infrastructure/lib/query/optimistic/hydration"

interface Input {
  amount: number
  consumedAt?: string
}

export const useCreateHydrationEntry = () => {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: (input: CreateHydrationEntryInput) =>
      new CreateHydrationEntryService().execute(input),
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
