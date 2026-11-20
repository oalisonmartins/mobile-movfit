import { useEffect } from "react"
import { AppState } from "react-native"
import { useWorkoutSessionStore } from "@/stores/workout"
import { cancelRestTimerNotifications } from "@/utils/notifications/rest-timer/cancel-rest-timer-notifications"
import { scheduleRestTimerNotifications } from "@/utils/notifications/rest-timer/schedule-rest-timer-notifications"

const syncRestTimerNotifications = async (isAppActive: boolean) => {
  const { restTimer } = useWorkoutSessionStore.getState()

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
