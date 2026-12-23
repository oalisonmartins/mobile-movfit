import { useMutation } from "@tanstack/react-query"
import { hydrationController } from "@/application/controllers/hydration-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
  replaceEntry,
} from "@/application/lib/query/optimistic/hydration"
import type { CreateHydrationEntryInput } from "@/shared/contracts/inputs/hydration"

interface Input {
  amount: number
  consumedAt?: string
}

export function useCreateHydrationEntry() {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: (input: CreateHydrationEntryInput) => {
      return hydrationController.createHydrationEntry(input)
    },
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
    onSuccess: (hydrationEntry, _input, context) => {
      replaceEntry(context.optimisticId, hydrationEntry)
    },
    onError: (_error, { amount }, context) => {
      if (context) {
        removeEntry({ id: context.optimisticId, amountConsumed: amount })
      }
    },
    onSettled: invalidate,
  })
}
