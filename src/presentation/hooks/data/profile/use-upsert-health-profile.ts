import { useMutation } from "@tanstack/react-query"
import type { UpsertHealthProfileInput } from "@/domain/types/health-profile"
import { UpsertHealthProfileService } from "@/infrastructure/http/services/health-profile/upsert-health-profile-service"
import { invalidateAfterHealthChange } from "@/infrastructure/lib/query/optimistic/macro-target"

export const useUpsertHealthProfile = () => {
  return useMutation({
    mutationFn: (input: UpsertHealthProfileInput) =>
      new UpsertHealthProfileService().execute(input),
    onSuccess: invalidateAfterHealthChange,
  })
}
