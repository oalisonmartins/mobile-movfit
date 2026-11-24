import { NOTIFICATION_OPTIONS } from "@/constants/notifications/preferences"

export type NotificationOptionId = (typeof NOTIFICATION_OPTIONS)[number]["id"]

type PreferencesStoreState = {
  notifications: Record<NotificationOptionId, boolean>
}

type PreferencesStoreActions = {
  setNotifications: (
    notification: Record<NotificationOptionId, boolean>,
  ) => void
}

export interface PreferencesStore {
  state: PreferencesStoreState
  actions: PreferencesStoreActions
}
