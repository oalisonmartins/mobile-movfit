import type { UserRepository } from "@/shared/contracts/repositories/user-repository"
import type { User } from "@/shared/types/user"

export class GetMeUseCase {
  constructor(private readonly userRepository: Pick<UserRepository, "getMe">) {}

  execute(): Promise<User> {
    return this.userRepository.getMe()
  }
}
