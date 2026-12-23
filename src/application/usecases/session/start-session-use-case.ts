import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { useSession } from "@/application/stores/session"
import type { Tokens } from "@/shared/contracts/inputs/auth"
import type { UserRepository } from "@/shared/contracts/repositories/user-repository"

export class StartSessionUseCase {
  constructor(
    private readonly userRepository: Pick<UserRepository, "getMeWithToken">,
    private readonly data: { waitForClear(): Promise<void> },
  ) {}

  async execute(tokens: Tokens): Promise<void> {
    await this.data.waitForClear()

    try {
      const me = await this.userRepository.getMeWithToken(tokens.accessToken)
      queryClient.setQueryData(keys.users.me(), me)
      useSession.getState().actions.setTokens(tokens)
    } catch {
      useSession.getState().actions.setTokens(tokens)
    }
  }
}
