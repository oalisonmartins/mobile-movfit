import { useSession } from "@/application/stores/session"
import { StartSessionUseCase } from "@/application/usecases/session/start-session-use-case"
import { SignUpInput } from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class SignUpUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "signUp">,
    private readonly startSessionUseCase: Pick<StartSessionUseCase, "execute">,
  ) {}

  async execute(input: SignUpInput): Promise<void> {
    try {
      const tokens = await this.authRepository.signUp(input)
      await this.startSessionUseCase.execute(tokens)
    } catch (error) {
      useSession.getState().actions.clearSession()
      throw error
    }
  }
}
