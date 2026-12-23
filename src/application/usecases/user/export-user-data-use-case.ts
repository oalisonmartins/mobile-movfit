import type { ExportUserDataInput } from "@/shared/contracts/inputs/user"
import type { UserRepository } from "@/shared/contracts/repositories/user-repository"

export class ExportUserDataUseCase {
  constructor(
    private readonly userRepository: Pick<UserRepository, "exportUserData">,
  ) {}

  execute(input: ExportUserDataInput): Promise<void> {
    return this.userRepository.exportUserData(input)
  }
}
