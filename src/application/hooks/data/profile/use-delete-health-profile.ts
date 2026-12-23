import { useMutation } from "@tanstack/react-query"
import { healthProfileController } from "@/application/controllers/health-profile-controller"
import { invalidateAfterHealthChange } from "@/application/lib/query/optimistic/macro-target"

export function useDeleteHealthProfile() {
  return useMutation({
    mutationFn: () => {
      return healthProfileController.deleteHealthProfile()
    },
    onSuccess: invalidateAfterHealthChange,
  })
}
