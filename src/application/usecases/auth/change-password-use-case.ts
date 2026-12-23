import type {
  ChangePasswordInput,
  ChangePasswordOutput,
} from "@/shared/contracts/inputs/auth"
import type { AuthRepository } from "@/shared/contracts/repositories/auth-repository"

export class ChangePasswordUseCase {
  constructor(
    private readonly authRepository: Pick<AuthRepository, "changePassword">,
  ) {}

  execute(input: ChangePasswordInput): Promise<ChangePasswordOutput> {
    return this.authRepository.changePassword(input)
  }
}
