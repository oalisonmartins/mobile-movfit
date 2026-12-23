import { SESSION_STORE_KEY } from "@/application/constants/stores/session"
import { protectedApi } from "@/application/lib/protected-api"
import { queryClient } from "@/application/lib/query/client"
import { keys } from "@/application/lib/query/keys"
import { restorePersistedQueryCache } from "@/application/lib/query/persist"
import { localUserData } from "@/application/storage/local-user-data"
import { useSession } from "@/application/stores/session"
import { RestoreSessionUseCase } from "@/application/usecases/session/restore-session-use-case"
import { HttpUserRepository } from "@/infrastructure/http/repositories/user-repository"
import { hasMigratedLegacyItem } from "@/infrastructure/storage/legacy-async-storage-migration"

export class SessionController {
  constructor(
    private readonly data: {
      clear(): Promise<void>
      clearOnSessionEnd(): () => void
    },
    private readonly hasMigrated: (name: string) => boolean,
    private readonly restoreCache: () => Promise<void>,

    private readonly restoreSessionUseCase: Pick<
      RestoreSessionUseCase,
      "execute"
    >,
  ) {}

  restoreSession(): Promise<void> {
    return this.restoreSessionUseCase.execute()
  }

  async restore() {
    // Zustand can resolve rehydrate() after a storage or parsing error.
    if (!useSession.persist.hasHydrated()) {
      throw new Error("Não foi possível ler a sessão salva.")
    }

    if (
      !useSession.getState().state.tokens &&
      this.hasMigrated(SESSION_STORE_KEY)
    ) {
      await this.data.clear()
    }

    await this.restoreCache()
    const restoring = this.restoreSession()

    if (!queryClient.getQueryData(keys.users.me())) {
      await restoring
    }
  }

  clearOnSessionEnd() {
    return this.data.clearOnSessionEnd()
  }
}

const userRepository = new HttpUserRepository(protectedApi)
export const sessionController = new SessionController(
  localUserData,
  hasMigratedLegacyItem,
  restorePersistedQueryCache,
  new RestoreSessionUseCase(userRepository),
)
