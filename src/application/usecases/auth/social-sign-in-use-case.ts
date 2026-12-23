import { useSession } from "@/application/stores/session"
import { StartSessionUseCase } from "@/application/usecases/session/start-session-use-case"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"
import { SocialProvider } from "@/shared/contracts/social-sign-in"

export class SocialSignInUseCase {
  constructor(
    private readonly authRepository: Pick<
      AuthRepository,
      "socialSignIn" | "getSocialCredential"
    >,
    private readonly startSessionUseCase: Pick<StartSessionUseCase, "execute">,
  ) {}

  async execute(provider: SocialProvider): Promise<void> {
    const credential = await this.authRepository.getSocialCredential(provider)
    if (!credential) {
      return
    }
    try {
      const tokens = await this.authRepository.socialSignIn(credential)
      await this.startSessionUseCase.execute(tokens)
    } catch (error) {
      useSession.getState().actions.clearSession()
      throw error
    }
  }
}
