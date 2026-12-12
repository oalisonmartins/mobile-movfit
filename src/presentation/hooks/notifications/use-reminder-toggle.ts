import { useEffect, useState } from "react"
import { AppState } from "react-native"
import type { ReminderKind } from "@/domain/types/reminder"
import { toast } from "@/infrastructure/lib/toast"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { usePreferences } from "@/presentation/stores/preferences"
import type { NotificationOptionId } from "@/presentation/stores/preferences/types"
import { hasNotificationPermission } from "@/utils/notifications/has-notification-permission"
import { openNotificationSettings } from "@/utils/notifications/open-notification-settings"
import { requestNotificationPermission } from "@/utils/notifications/request-notification-permission"

const BLOCKED_NOTIFICATIONS: Record<NotificationOptionId, boolean> = {
  workout: false,
  hydration: false,
  meals: false,
  weekly: false,
}

export const useReminderToggle = () => {
  const {
    state: { notifications },
    actions: { setNotifications },
  } = usePreferences()
  const [isPermissionBlocked, setIsPermissionBlocked] = useState(false)

  // Re-checked on every foreground, so allowing notifications in system settings shows up on return.
  useEffect(() => {
    const checkPermission = async () => {
      setIsPermissionBlocked(!(await hasNotificationPermission()))
    }

    checkPermission()

    const appStateSubscription = AppState.addEventListener(
      "change",
      appState => {
        if (appState === "active") {
          checkPermission()
        }
      },
    )

    return () => appStateSubscription.remove()
  }, [])

  const toggleReminder = async (kind: ReminderKind, isEnabled: boolean) => {
    if (isEnabled && !(await requestNotificationPermission())) {
      setIsPermissionBlocked(true)
      toast.info(REMINDERS_COPY.permissionDenied, {
        action: {
          label: REMINDERS_COPY.openSettings,
          onClick: openNotificationSettings,
        },
      })
      return
    }

    if (isEnabled) {
      setIsPermissionBlocked(false)
    }

    setNotifications({ ...notifications, [kind]: isEnabled })
  }

  return {
    // Blocked notifications show as off, since nothing can be scheduled; the saved choices return once allowed.
    notifications: isPermissionBlocked ? BLOCKED_NOTIFICATIONS : notifications,
    isPermissionBlocked,
    openNotificationSettings,
    toggleReminder,
  }
}
