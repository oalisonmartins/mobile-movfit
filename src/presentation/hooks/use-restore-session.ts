import { useEffect, useState } from "react"
import { sessionController } from "@/application/controllers/session-controller"
import { persistedStoreRegistry } from "@/application/storage/persisted-store-registry"

export function useRestoreSession() {
  const [isRestoring, setIsRestoring] = useState(true)

  useEffect(() => {
    let isActive = true

    const stopClearingOnSessionEnd = sessionController.clearOnSessionEnd()

    async function hydrateAndRestoreSession() {
      await persistedStoreRegistry.hydrateAll()

      if (!isActive) {
        return
      }

      try {
        await sessionController.restore()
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
