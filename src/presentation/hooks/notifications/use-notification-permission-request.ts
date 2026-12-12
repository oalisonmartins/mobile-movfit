import { useEffect } from "react"
import { usePreferences } from "@/presentation/stores/preferences"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"

// Asks automatically only once per install: the OS caps repeated prompts, so later changes go through system settings.
export const useNotificationPermissionRequest = (shouldRequest: boolean) => {
  const isRequested = usePreferences(
    ({ state }) => state.hasRequestedNotificationPermission === true,
  )
  const markRequested = usePreferences(
    ({ actions }) => actions.markNotificationPermissionRequested,
  )

  useEffect(() => {
    if (!shouldRequest || isRequested) {
      return
    }

    const requestPermission = async () => {
      // A denied or failed request still lets the reminder sync run and cancel stale reminders.
      await Promise.allSettled([requestNotificationPermission()])
      markRequested()
    }

    requestPermission()
  }, [shouldRequest, isRequested, markRequested])

  return isRequested
}
