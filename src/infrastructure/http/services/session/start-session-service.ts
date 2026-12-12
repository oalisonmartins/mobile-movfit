import type { Tokens } from "@/infrastructure/http/types/auth"
import type { UserResponse } from "@/infrastructure/http/types/user"
import { publicApi } from "@/infrastructure/lib/axios/public-api"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { localUserDataService } from "@/infrastructure/storage/local-user-data-service"
import { useSession } from "@/presentation/stores/session"

export class StartSessionService {
  async execute(tokens: Tokens): Promise<void> {
    await localUserDataService.waitForClear()

    try {
      const {
        data: { user: me },
      } = await publicApi.get<UserResponse>("/users/me", {
        headers: { Authorization: `Bearer ${tokens.accessToken}` },
      })

      queryClient.setQueryData(keys.users.me(), me)
      useSession.getState().actions.setSession({ tokens })
    } catch {
      useSession.getState().actions.setTokens(tokens)
    }
  }
}
