import { useMutation } from "@tanstack/react-query"
import { macroTargetController } from "@/application/controllers/macro-target-controller"
import {
  invalidateAfterNewTarget,
  replaceMacroTarget,
} from "@/application/lib/query/optimistic/macro-target"

export function useAcceptMacroTargetSuggestion() {
  return useMutation({
    mutationFn: (input: string) => {
      return macroTargetController.acceptMacroTargetSuggestion(input)
    },
    onSuccess: macroTarget => {
      replaceMacroTarget(macroTarget)
      return invalidateAfterNewTarget()
    },
  })
}
