import { useSession } from "@/application/stores/session"
import { StartSessionUseCase } from "@/application/usecases/session/start-session-use-case"
import { SignInInput } from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class SignInUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "signIn">,
    private readonly startSessionUseCase: Pick<StartSessionUseCase, "execute">,
  ) {}

  async execute(input: SignInInput): Promise<void> {
    try {
      const tokens = await this.authRepository.signIn(input)
      await this.startSessionUseCase.execute(tokens)
    } catch (error) {
      useSession.getState().actions.clearSession()
      throw error
    }
  }
}
