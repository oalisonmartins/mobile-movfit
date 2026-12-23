import { useMutation } from "@tanstack/react-query"
import { healthProfileController } from "@/application/controllers/health-profile-controller"
import { invalidateAfterHealthChange } from "@/application/lib/query/optimistic/macro-target"
import type { UpsertHealthProfileInput } from "@/shared/contracts/health"

export function useUpsertHealthProfile() {
  return useMutation({
    mutationFn: (input: UpsertHealthProfileInput) => {
      return healthProfileController.upsertHealthProfile(input)
    },
    onSuccess: invalidateAfterHealthChange,
  })
}
