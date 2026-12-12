import { useMutation } from "@tanstack/react-query"
import type { UpdateMacroTargetSettingsInput } from "@/domain/types/macro-target"
import { UpdateMacroTargetSettingsService } from "@/infrastructure/http/services/macro-target/update-macro-target-settings-service"
import {
  invalidateTargets,
  patchSettings,
} from "@/infrastructure/lib/query/optimistic/macro-target"
import { rollback } from "@/infrastructure/lib/query/optimistic/rollback"

export const useUpdateMacroTargetSettings = () => {
  return useMutation({
    mutationFn: (input: UpdateMacroTargetSettingsInput) =>
      new UpdateMacroTargetSettingsService().execute(input),
    onMutate: patchSettings,
    onError: (_error, _input, snapshot) => rollback(snapshot),
    onSettled: invalidateTargets,
  })
}
