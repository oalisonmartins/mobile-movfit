import { useMutation } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  user: User
}

export const useFinishOnboarding = () => {
  return useMutation({
    mutationFn: async () => {
      try {
        const {
          data: { user },
        } = await protectedApi.get<ApiResponse>("/users/me")

        return user
      } catch (err) {
        throw toApiError(err)
      }
    },
    onSuccess: user => queryClient.setQueryData(keys.users.me(), user),
  })
}
