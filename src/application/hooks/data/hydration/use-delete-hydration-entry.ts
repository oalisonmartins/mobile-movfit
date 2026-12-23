import { useMutation } from "@tanstack/react-query"
import { hydrationController } from "@/application/controllers/hydration-controller"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import {
  insertEntry,
  invalidate,
  removeEntry,
} from "@/application/lib/query/optimistic/hydration"
import type { HydrationEntry } from "@/shared/contracts/hydration"

interface Input {
  hydrationEntry: HydrationEntry
}

export function useDeleteHydrationEntry() {
  return useMutation({
    mutationKey: keys.hydrations.all(),
    mutationFn: ({ hydrationEntry }: Input) => {
      return hydrationController.deleteHydrationEntry(hydrationEntry)
    },
    onMutate: async ({ hydrationEntry }) => {
      await queryClient.cancelQueries({ queryKey: keys.hydrations.all() })
      removeEntry(hydrationEntry)
    },
    onError: (_error, { hydrationEntry }) => {
      insertEntry(hydrationEntry)
    },
    onSettled: invalidate,
  })
}
