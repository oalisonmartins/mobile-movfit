import type { UserRepository } from "@/shared/contracts/repositories/user-repository"

export class DeleteAccountUseCase {
  constructor(
    private readonly userRepository: Pick<UserRepository, "deleteAccount">,
  ) {}

  execute(): Promise<void> {
    return this.userRepository.deleteAccount()
  }
}
