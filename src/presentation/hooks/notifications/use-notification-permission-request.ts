import { useEffect } from "react"
import { notificationController } from "@/application/controllers/notification-controller"
import { usePreferences } from "@/presentation/stores/preferences"

// Asks automatically only once per install: the OS caps repeated prompts, so later changes go through system settings.
export function useNotificationPermissionRequest(shouldRequest: boolean) {
  const isRequested = usePreferences(({ state }) => {
    return state.hasRequestedNotificationPermission === true
  })
  const markRequested = usePreferences(({ actions }) => {
    return actions.markNotificationPermissionRequested
  })

  useEffect(() => {
    if (!shouldRequest || isRequested) {
      return
    }

    async function requestPermission() {
      // A denied or failed request still lets the reminder sync run and cancel stale reminders.
      await Promise.allSettled([
        notificationController.requestNotificationPermission(),
      ])
      markRequested()
    }

    requestPermission()
  }, [shouldRequest, isRequested, markRequested])

  return isRequested
}
