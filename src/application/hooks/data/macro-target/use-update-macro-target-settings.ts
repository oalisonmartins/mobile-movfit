import { useMutation } from "@tanstack/react-query"
import { macroTargetController } from "@/application/controllers/macro-target-controller"
import {
  invalidateTargets,
  patchSettings,
} from "@/application/lib/query/optimistic/macro-target"
import { rollback } from "@/application/lib/query/optimistic/rollback"
import type { UpdateMacroTargetSettingsInput } from "@/shared/contracts/macro-target"

export function useUpdateMacroTargetSettings() {
  return useMutation({
    mutationFn: (input: UpdateMacroTargetSettingsInput) => {
      return macroTargetController.updateMacroTargetSettings(input)
    },
    onMutate: patchSettings,
    onError: (_error, _input, snapshot) => {
      rollback(snapshot)
    },
    onSettled: invalidateTargets,
  })
}
