import { useMutation } from "@tanstack/react-query"
import { RejectMacroTargetSuggestionService } from "@/infrastructure/http/services/macro-target/reject-macro-target-suggestion-service"
import {
  invalidateTargets,
  removePendingSuggestion,
} from "@/infrastructure/lib/query/optimistic/macro-target"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useRejectMacroTargetSuggestion = () => {
  return useMutation({
    mutationFn: (input: string) =>
      new RejectMacroTargetSuggestionService().execute(input),
    onMutate: removePendingSuggestion,
    onError: (_error, _suggestionId, snapshot) => rollback(snapshot),
    onSettled: invalidateTargets,
  })
}
