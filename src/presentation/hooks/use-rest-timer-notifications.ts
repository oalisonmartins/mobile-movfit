import { useEffect } from "react"
import { AppState } from "react-native"
import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { cancelRestTimerNotifications } from "@/utils/notifications/rest-timer/cancel-rest-timer-notifications"
import { scheduleRestTimerNotifications } from "@/utils/notifications/rest-timer/schedule-rest-timer-notifications"

const syncRestTimerNotifications = async (isAppActive: boolean) => {
  const {
    state: { restTimer },
  } = useWorkoutSession.getState()

  try {
    if (isAppActive || !restTimer) {
      await cancelRestTimerNotifications()
      return
    }

    await scheduleRestTimerNotifications(restTimer.endsAt)
  } catch {
    await Promise.allSettled([cancelRestTimerNotifications()])
  }
}

export const useRestTimerNotifications = () => {
  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        syncRestTimerNotifications(appState === "active")
      },
    )

    return () => appStateSubscription.remove()
  }, [])
}
