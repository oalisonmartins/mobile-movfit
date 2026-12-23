import type { ReminderKind } from "@/application/contracts/reminder"

export type NotificationOptionId = ReminderKind
type PreferencesStoreState = {
  notifications: Record<NotificationOptionId, boolean>
  hasRequestedNotificationPermission?: boolean
}

type PreferencesStoreActions = {
  setNotifications: (
    notification: Record<NotificationOptionId, boolean>,
  ) => void
  markNotificationPermissionRequested: () => void
}

export interface PreferencesStore {
  state: PreferencesStoreState
  actions: PreferencesStoreActions
}
