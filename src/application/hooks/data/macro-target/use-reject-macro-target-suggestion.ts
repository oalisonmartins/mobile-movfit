import { useMutation } from "@tanstack/react-query"
import { macroTargetController } from "@/application/controllers/macro-target-controller"
import {
  invalidateTargets,
  removePendingSuggestion,
} from "@/application/lib/query/optimistic/macro-target"
import { rollback } from "@/application/lib/query/optimistic/rollback"

export function useRejectMacroTargetSuggestion() {
  return useMutation({
    mutationFn: (input: string) => {
      return macroTargetController.rejectMacroTargetSuggestion(input)
    },
    onMutate: removePendingSuggestion,
    onError: (_error, _suggestionId, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidateTargets,
  })
}
