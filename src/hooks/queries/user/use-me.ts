import { queryOptions, useSuspenseQuery } from "@tanstack/react-query"
import { protectedApi } from "@/lib/axios/protected-api"
import { keys } from "@/lib/query/keys"
import { User } from "@/types/user"
import { toApiError } from "@/utils/to-api-error"

interface ApiResponse {
  user: User
}

export const meOptions = () => {
  return queryOptions({
    queryKey: keys.users.me(),
    queryFn: async () => {
      try {
        const {
          data: { user },
        } = await protectedApi.get<ApiResponse>("/users/me")

        return user
      } catch (error) {
        throw toApiError(error)
      }
    },
  })
}

export const useMe = () => useSuspenseQuery(meOptions())
