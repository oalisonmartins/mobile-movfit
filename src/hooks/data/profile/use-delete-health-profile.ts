import { useMutation } from "@tanstack/react-query"
import { invalidateAfterHealthChange } from "@/lib/query/optimistic/macro-target"
import { healthProfileService } from "@/services/health-profile-service"

export const useDeleteHealthProfile = () => {
  return useMutation({
    mutationFn: healthProfileService.remove,
    onSuccess: invalidateAfterHealthChange,
  })
}
