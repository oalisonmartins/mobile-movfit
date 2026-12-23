import { useEffect } from "react"
import { AppState } from "react-native"
import { stepCountController } from "@/application/controllers/step-count-controller"

import { useStepSync } from "@/application/stores/step-sync"

export function useStepCountSync(enabled: boolean) {
  const isStepSyncEnabled = useStepSync(({ state }) => {
    return state.isEnabled
  })
  const isActive = enabled && isStepSyncEnabled

  useEffect(() => {
    if (!isActive) {
      return
    }

    void stepCountController.syncSteps()

    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") {
        void stepCountController.syncSteps()
      }
    })

    return () => {
      subscription.remove()
    }
  }, [isActive])
}
