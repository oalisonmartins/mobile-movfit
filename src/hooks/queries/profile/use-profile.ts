import { useQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { Profile } from "@/types/profile"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  profile: Profile
}

export const useProfile = (userId: string) => {
  return useQuery({
    queryKey: keys.users.profile(userId),
    queryFn: async () => {
      try {
        const {
          data: { profile },
        } = await protectedApi.get<ApiResponse>("/profiles/me")

        return profile
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}
