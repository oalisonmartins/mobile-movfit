import { useEffect } from "react"
import { workoutSessionService } from "@/services/workout-session-service"
import { useConnectivityStore } from "@/stores/connectivity"

const syncSessions = async () => {
  try {
    await workoutSessionService.pullHistory()
    await workoutSessionService.syncPending()
  } catch {
    return
  }
}

export const useWorkoutSessionSync = (enabled: boolean) => {
  const isOffline = useConnectivityStore(state => state.isOffline)

  useEffect(() => {
    if (!enabled || isOffline) {
      return
    }

    void syncSessions()
  }, [enabled, isOffline])
}
