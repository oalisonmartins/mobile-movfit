import type { User } from "@/domain/types/user"
import type { UserResponse } from "@/infrastructure/http/types/user"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { toApiError } from "@/utils/api/to-api-error"

export class GetMeService {
  async execute(): Promise<User> {
    try {
      const {
        data: { user },
      } = await protectedApi.get<UserResponse>("/users/me")

      return user
    } catch (error) {
      throw toApiError(error)
    }
  }
}
