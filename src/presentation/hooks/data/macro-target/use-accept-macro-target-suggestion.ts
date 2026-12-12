import { useMutation } from "@tanstack/react-query"
import { AcceptMacroTargetSuggestionService } from "@/infrastructure/http/services/macro-target/accept-macro-target-suggestion-service"
import {
  invalidateAfterNewTarget,
  replaceMacroTarget,
} from "@/infrastructure/lib/query/optimistic/macro-target"

export const useAcceptMacroTargetSuggestion = () => {
  return useMutation({
    mutationFn: (input: string) =>
      new AcceptMacroTargetSuggestionService().execute(input),
    onSuccess: macroTarget => {
      replaceMacroTarget(macroTarget)
      return invalidateAfterNewTarget()
    },
  })
}
