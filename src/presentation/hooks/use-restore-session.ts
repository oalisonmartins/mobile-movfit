import { useEffect, useState } from "react"
import { sessionController } from "@/application/controllers/session-controller"
import { persistedStoreRegistry } from "@/application/storage/persisted-store-registry"

export function useRestoreSession() {
  const [status, setStatus] = useState<"restoring" | "ready" | "error">(
    "restoring",
  )
  useEffect(() => {
    return sessionController.clearOnSessionEnd()
  }, [])

  useEffect(() => {
    if (status !== "restoring") {
      return
    }

    let isActive = true

    async function hydrateAndRestoreSession() {
      try {
        await persistedStoreRegistry.hydrateAll()
        if (!isActive) {
          return
        }

        await sessionController.restore()
        if (isActive) {
          setStatus("ready")
        }
      } catch {
        if (isActive) {
          setStatus("error")
        }
      }
    }

    void hydrateAndRestoreSession()

    return () => {
      isActive = false
    }
  }, [status])

  return {
    isRestoring: status === "restoring",
    restoreFailed: status === "error",
    retryRestore: () => {
      setStatus("restoring")
    },
  }
}
