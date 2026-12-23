import { useMutation } from "@tanstack/react-query"
import { profileController } from "@/application/controllers/profile-controller"
import { invalidate } from "@/application/lib/query/optimistic/profile"
import type { UpdateProfileInput } from "@/shared/contracts/profile"

export function useUpdateProfile() {
  return useMutation({
    mutationFn: (input: UpdateProfileInput) => {
      return profileController.updateProfile(input)
    },
    onSuccess: invalidate,
  })
}
