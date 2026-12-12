import { ApiError } from "@/infrastructure/http/errors/api-error"
import type { UserResponse } from "@/infrastructure/http/types/user"
import { protectedApi } from "@/infrastructure/lib/axios/protected-api"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { useSession } from "@/presentation/stores/session"
import { isIncompleteOnboardingError } from "@/utils/api/is-incomplete-onboarding-error"
import { toApiError } from "@/utils/api/to-api-error"

const UNAUTHORIZED_STATUS = 401

export class RestoreSessionService {
  async execute(): Promise<void> {
    const {
      state: { tokens },
      actions: { clearSession },
    } = useSession.getState()

    if (!tokens) {
      return
    }

    try {
      const {
        data: { user: me },
      } = await protectedApi.get<UserResponse>("/users/me")

      queryClient.setQueryData(keys.users.me(), me)
    } catch (error) {
      const apiError = toApiError(error)

      if (
        apiError instanceof ApiError &&
        apiError.status === UNAUTHORIZED_STATUS &&
        !isIncompleteOnboardingError(apiError)
      ) {
        clearSession()
      }
    }
  }
}
