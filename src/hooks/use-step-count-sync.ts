import { useEffect } from "react"
import { AppState } from "react-native"
import { stepSyncService } from "@/services/step-sync-service"
import { useStepSyncStore } from "@/stores/step-sync"

const syncSteps = async () => {
  try {
    await stepSyncService.syncIfDue()
  } catch {
    return
  }
}

export const useStepCountSync = (enabled: boolean) => {
  const isStepSyncEnabled = useStepSyncStore(state => state.isEnabled)
  const isActive = enabled && isStepSyncEnabled

  useEffect(() => {
    if (!isActive) return

    void syncSteps()

    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") void syncSteps()
    })

    return () => subscription.remove()
  }, [isActive])
}
