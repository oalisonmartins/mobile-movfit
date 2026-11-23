import { useMutation } from "@tanstack/react-query"
import {
  invalidateTargets,
  removePendingSuggestion,
} from "@/lib/query/optimistic/macro-target"
import { rollback } from "@/lib/query/optimistic/rollback"
import { macroTargetService } from "@/services/macro-target-service"

export const useRejectMacroTargetSuggestion = () => {
  return useMutation({
    mutationFn: macroTargetService.rejectSuggestion,
    onMutate: removePendingSuggestion,
    onError: (_error, _suggestionId, snapshot) => rollback(snapshot),
    onSettled: invalidateTargets,
  })
}
