import { useMutation } from "@tanstack/react-query"
import { DeleteHealthProfileService } from "@/infrastructure/http/services/health-profile/delete-health-profile-service"
import { invalidateAfterHealthChange } from "@/infrastructure/lib/query/optimistic/macro-target"

export const useDeleteHealthProfile = () => {
  return useMutation({
    mutationFn: () => new DeleteHealthProfileService().execute(),
    onSuccess: invalidateAfterHealthChange,
  })
}
