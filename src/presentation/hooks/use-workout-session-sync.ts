import { useEffect } from "react"
import { PullWorkoutSessionHistoryService } from "@/infrastructure/http/services/workout-session/pull-workout-session-history-service"
import { SyncPendingWorkoutSessionsService } from "@/infrastructure/http/services/workout-session/sync-pending-workout-sessions-service"
import { useConnectivity } from "@/presentation/stores/connectivity"

const syncSessions = async () => {
  try {
    await new PullWorkoutSessionHistoryService().execute()
    await new SyncPendingWorkoutSessionsService().execute()
  } catch {
    return
  }
}

export const useWorkoutSessionSync = (enabled: boolean) => {
  const isOffline = useConnectivity(({ state }) => state.isOffline)

  useEffect(() => {
    if (!enabled || isOffline) {
      return
    }

    void syncSessions()
  }, [enabled, isOffline])
}
