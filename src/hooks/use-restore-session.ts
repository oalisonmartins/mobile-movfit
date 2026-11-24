import { useEffect, useState } from "react"
import { sessionService } from "@/services/session-service"
import { useSession } from "@/stores/session"

const useRestoreSession = () => {
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    const restoreSession = async () => {
      try {
        await sessionService.restoreSession()
      } finally {
        setIsRestoring(false)
      }
    }

    if (useSession.persist.hasHydrated()) {
      restoreSession()
      return
    }

    return useSession.persist.onFinishHydration(restoreSession)
  }, [])

  return {
    isRestoring,
  }
}

export default useRestoreSession
