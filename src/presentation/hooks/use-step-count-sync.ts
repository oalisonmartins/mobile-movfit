import { useEffect } from "react"
import { AppState } from "react-native"
import { SyncDeviceStepsIfDueService } from "@/infrastructure/http/services/step-count/sync-device-steps-if-due-service"
import { useStepSync } from "@/presentation/stores/step-sync"

const syncSteps = async () => {
  try {
    await new SyncDeviceStepsIfDueService().execute()
  } catch {
    return
  }
}

export const useStepCountSync = (enabled: boolean) => {
  const isStepSyncEnabled = useStepSync(({ state }) => state.isEnabled)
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
