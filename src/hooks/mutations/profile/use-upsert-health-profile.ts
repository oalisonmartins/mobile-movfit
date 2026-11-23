import { useMutation } from "@tanstack/react-query"
import { invalidateAfterHealthChange } from "@/lib/query/optimistic/macro-target"
import { healthProfileService } from "@/services/health-profile-service"

export const useUpsertHealthProfile = () => {
  return useMutation({
    mutationFn: healthProfileService.upsert,
    onSuccess: invalidateAfterHealthChange,
  })
}
