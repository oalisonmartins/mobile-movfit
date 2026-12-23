import { useEffect, useState } from "react"
import { AppState } from "react-native"
import type { ReminderKind } from "@/application/contracts/reminder"
import { notificationController } from "@/application/controllers/notification-controller"
import { REMINDERS_COPY } from "@/presentation/copies/notifications/reminders"
import { usePreferences } from "@/presentation/stores/preferences"
import type { NotificationOptionId } from "@/presentation/types/stores/preferences"
import { toast } from "@/shared/lib/toast"

const BLOCKED_NOTIFICATIONS: Record<NotificationOptionId, boolean> = {
  workout: false,
  hydration: false,
  meals: false,
  weekly: false,
}

export function useReminderToggle() {
  const {
    state: { notifications },
    actions: { setNotifications },
  } = usePreferences()
  const [isPermissionBlocked, setIsPermissionBlocked] = useState(false)

  // Re-checked on every foreground, so allowing notifications in system settings shows up on return.
  useEffect(() => {
    async function checkPermission() {
      setIsPermissionBlocked(
        !(await notificationController.hasNotificationPermission()),
      )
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

    return () => {
      appStateSubscription.remove()
    }
  }, [])

  async function toggleReminder(kind: ReminderKind, isEnabled: boolean) {
    if (
      isEnabled &&
      !(await notificationController.requestNotificationPermission())
    ) {
      setIsPermissionBlocked(true)
      toast.info(REMINDERS_COPY.permissionDenied, {
        action: {
          label: REMINDERS_COPY.openSettings,
          onClick: () => {
            return notificationController.openNotificationSettings()
          },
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
    openNotificationSettings: () => {
      return notificationController.openNotificationSettings()
    },
    toggleReminder,
  }
}
