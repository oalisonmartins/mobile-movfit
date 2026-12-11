import { useEffect, useState } from "react"
import { queryClient } from "@/lib/query/client"
import { keys } from "@/lib/query/keys"
import { restorePersistedQueryCache } from "@/lib/query/persist"
import { localUserDataService } from "@/services/local-user-data-service"
import { sessionService } from "@/services/session-service"
import { useSession } from "@/stores/session"

const useRestoreSession = () => {
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    const restoreSession = async () => {
      try {
        // Without tokens, anything left on disk belongs to a logout that was interrupted (e.g. the app was killed).
        if (!useSession.getState().state.tokens) {
          await localUserDataService.clear()
        }

        await restorePersistedQueryCache()
        const restoring = sessionService.restoreSession()

        // With a cached user the app opens right away and the session is checked in the background.
        if (!queryClient.getQueryData(keys.users.me())) await restoring
      } finally {
        setIsRestoring(false)
      }
    }

    const stopClearingOnSessionEnd = localUserDataService.clearOnSessionEnd()

    // rehydrate settles even when the stored session fails to load (onFinishHydration would never fire), starting signed out.
    const hydrateSession = useSession.persist.hasHydrated()
      ? Promise.resolve()
      : Promise.resolve(useSession.persist.rehydrate())

    // A superseded rehydrate (StrictMode re-run) resolves before the data loads, so only the live effect restores.
    let isActive = true
    hydrateSession.then(() => {
      if (isActive) restoreSession()
    })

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
