import { useEffect } from "react"
import { AppState } from "react-native"
import { notificationController } from "@/application/controllers/notification-controller"
import { useWorkoutSession } from "@/application/stores/workout-session"

async function syncRestTimerNotifications(isAppActive: boolean) {
  const {
    state: { restTimer },
  } = useWorkoutSession.getState()

  try {
    if (isAppActive || !restTimer) {
      await notificationController.cancelRestTimerNotifications()
      return
    }

    await notificationController.scheduleRestTimerNotifications(
      restTimer.endsAt,
    )
  } catch {
    await Promise.allSettled([
      notificationController.cancelRestTimerNotifications(),
    ])
  }
}

export function useRestTimerNotifications() {
  useEffect(() => {
    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        syncRestTimerNotifications(appState === "active")
      },
    )

    return () => {
      appStateSubscription.remove()
    }
  }, [])
}
