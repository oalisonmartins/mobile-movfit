import { useMutation } from "@tanstack/react-query"
import {
  invalidateTargets,
  patchSettings,
} from "@/lib/query/optimistic/macro-target"
import { rollback } from "@/lib/query/optimistic/rollback"
import { macroTargetService } from "@/services/macro-target-service"

export const useUpdateMacroTargetSettings = () => {
  return useMutation({
    mutationFn: macroTargetService.updateSettings,
    onMutate: patchSettings,
    onError: (_error, _input, snapshot) => rollback(snapshot),
    onSettled: invalidateTargets,
  })
}
