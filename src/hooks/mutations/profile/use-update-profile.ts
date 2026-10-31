import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { invalidate } from "@/lib/query/optimistic/profile"
import { Profile, UpdateProfileInput } from "@/types/profile"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  profile: Profile
}

export const useUpdateProfile = () => {
  return useMutation({
    mutationFn: async (input: UpdateProfileInput) => {
      try {
        const {
          data: { profile },
        } = await protectedApi.patch<ApiResponse>("/profiles/me", input)

        return profile
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: invalidate,
  })
}
