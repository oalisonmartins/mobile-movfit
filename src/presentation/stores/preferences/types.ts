import { NOTIFICATION_OPTIONS } from "@/constants/notifications/preferences"

export type NotificationOptionId = (typeof NOTIFICATION_OPTIONS)[number]["id"]

type PreferencesStoreState = {
  notifications: Record<NotificationOptionId, boolean>
  // Stores persisted before this field existed hydrate without it, which reads as not requested.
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
