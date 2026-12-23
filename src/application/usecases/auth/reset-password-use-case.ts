import type { ResetPasswordInput } from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class ResetPasswordUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "resetPassword">,
  ) {}

  execute(input: ResetPasswordInput): Promise<void> {
    return this.authRepository.resetPassword(input)
  }
}
