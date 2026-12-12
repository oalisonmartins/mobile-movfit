import { useEffect, useState } from "react"
import { RestoreSessionService } from "@/infrastructure/http/services/session/restore-session-service"
import { queryClient } from "@/infrastructure/lib/query/client"
import { keys } from "@/infrastructure/lib/query/keys"
import { restorePersistedQueryCache } from "@/infrastructure/lib/query/persist"
import { hasMigratedLegacyItem } from "@/infrastructure/storage/legacy-async-storage-migration"
import { localUserDataService } from "@/infrastructure/storage/local-user-data-service"
import { persistedStoreRegistry } from "@/infrastructure/storage/persisted-store-registry"
import { SESSION_STORE_KEY, useSession } from "@/presentation/stores/session"

const restoreSession = async () => {
  if (
    useSession.persist.hasHydrated() &&
    !useSession.getState().state.tokens &&
    hasMigratedLegacyItem(SESSION_STORE_KEY)
  ) {
    await localUserDataService.clear()
  }

  await restorePersistedQueryCache()
  const restoring = new RestoreSessionService().execute()

  if (!queryClient.getQueryData(keys.users.me())) {
    await restoring
  }
}

const useRestoreSession = () => {
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    let isActive = true

    const stopClearingOnSessionEnd = localUserDataService.clearOnSessionEnd()

    const hydrateAndRestoreSession = async () => {
      await persistedStoreRegistry.hydrateAll()

      if (!isActive) {
        return
      }

      try {
        await restoreSession()
      } finally {
        setIsRestoring(false)
      }
    }

    void hydrateAndRestoreSession()

    return () => {
      isActive = false
      stopClearingOnSessionEnd()
    }
  }, [])

  return {
    isRestoring,
  }
}

export default useRestoreSession
