import { useNotifications } from "@/stores/notifications"

export const ensureNotificationsHydrated = async () => {
  if (useNotifications.persist.hasHydrated()) return

  await useNotifications.persist.rehydrate()
}
