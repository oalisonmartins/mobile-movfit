import { useNotificationsStore } from "@/stores/notifications"

export const ensureNotificationsHydrated = async () => {
  if (useNotificationsStore.persist.hasHydrated()) return

  await useNotificationsStore.persist.rehydrate()
}
