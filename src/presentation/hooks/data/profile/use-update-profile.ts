import { useMutation } from "@tanstack/react-query"
import type { UpdateProfileInput } from "@/domain/types/profile"
import { UpdateProfileService } from "@/infrastructure/http/services/profile/update-profile-service"
import { invalidate } from "@/infrastructure/lib/query/optimistic/profile"

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: (input: UpdateProfileInput) =>
      new UpdateProfileService().execute(input),
    onSuccess: invalidate,
  })
}
