import type { ForgotPasswordInput } from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class ForgotPasswordUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "forgotPassword">,
  ) {}

  execute(input: ForgotPasswordInput): Promise<void> {
    return this.authRepository.forgotPassword(input)
  }
}
