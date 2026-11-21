import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/profile"
import { profileService } from "@/services/profile-service"

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: profileService.updateProfile,
    onSuccess: invalidate,
  })
}
