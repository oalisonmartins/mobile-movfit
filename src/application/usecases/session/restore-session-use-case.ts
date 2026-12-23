import { isIncompleteOnboardingError } from "@/application/helpers/api/is-incomplete-onboarding-error"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { useSession } from "@/application/stores/session"
import type { UserRepository } from "@/shared/contracts/repositories/user-repository"
import { ApiError } from "@/shared/errors/api-error"

const UNAUTHORIZED_STATUS = 401

export class RestoreSessionUseCase {
  constructor(private readonly userRepository: Pick<UserRepository, "getMe">) {}

  async execute(): Promise<void> {
    const {
      state: { tokens },
      actions: { clearSession },
    } = useSession.getState()

    if (!tokens) {
      return
    }

    try {
      const me = await this.userRepository.getMe()
      queryClient.setQueryData(keys.users.me(), me)
    } catch (apiError) {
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
