import { useEffect } from "react"
import { workoutSessionController } from "@/application/controllers/workout-session-controller"

import { useConnectivity } from "@/presentation/stores/connectivity"

export function useWorkoutSessionSync(enabled: boolean) {
  const isOffline = useConnectivity(({ state }) => {
    return state.isOffline
  })

  useEffect(() => {
    if (!enabled || isOffline) {
      return
    }

    void workoutSessionController.syncSessions()
  }, [enabled, isOffline])
}
