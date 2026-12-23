import { protectedApi } from "@/application/lib/protected-api"
import { localUserData } from "@/application/storage/local-user-data"
import { DeleteAccountUseCase } from "@/application/usecases/user/delete-account-use-case"
import { ExportUserDataUseCase } from "@/application/usecases/user/export-user-data-use-case"
import { GetMeUseCase } from "@/application/usecases/user/get-me-use-case"
import { HttpUserRepository } from "@/infrastructure/http/repositories/user-repository"
import type { ExportUserDataInput } from "@/shared/contracts/inputs/user"
import type { User } from "@/shared/types/user"

export class UserController {
  constructor(
    private readonly data: { clear(): Promise<void> },
    private readonly deleteAccountUseCase: Pick<
      DeleteAccountUseCase,
      "execute"
    >,
    private readonly exportUserDataUseCase: Pick<
      ExportUserDataUseCase,
      "execute"
    >,
    private readonly getMeUseCase: Pick<GetMeUseCase, "execute">,
  ) {}

  async deleteAccount(): Promise<void> {
    await this.deleteAccountUseCase.execute()
    await this.data.clear()
  }

  exportUserData(input: ExportUserDataInput): Promise<void> {
    return this.exportUserDataUseCase.execute(input)
  }

  getMe(): Promise<User> {
    return this.getMeUseCase.execute()
  }
}

const userRepository = new HttpUserRepository(protectedApi)
export const userController = new UserController(
  localUserData,
  new DeleteAccountUseCase(userRepository),
  new ExportUserDataUseCase(userRepository),
  new GetMeUseCase(userRepository),
)
