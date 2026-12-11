import { useMutation } from "@tanstack/react-query"
import {
  invalidateAfterNewTarget,
  replaceMacroTarget,
} from "@/lib/query/optimistic/macro-target"
import { macroTargetService } from "@/services/macro-target-service"

export const useAcceptMacroTargetSuggestion = () => {
  return useMutation({
    mutationFn: macroTargetService.acceptSuggestion,
    onSuccess: macroTarget => {
      replaceMacroTarget(macroTarget)
      return invalidateAfterNewTarget()
    },
  })
}
