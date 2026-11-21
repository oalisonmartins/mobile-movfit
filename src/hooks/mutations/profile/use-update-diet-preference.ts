import { useMutation } from "@tanstack/react-query"
import { invalidate } from "@/lib/query/optimistic/profile"
import { profileService } from "@/services/profile-service"

export const useUpdateDietPreference = () => {
  return useMutation({
    mutationFn: profileService.updateDietPreference,
    onSuccess: invalidate,
  })
}
