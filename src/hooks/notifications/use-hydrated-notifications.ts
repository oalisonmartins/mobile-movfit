import { useEffect, useState } from "react"
import { useNotifications } from "@/stores/notifications"

export const useHydratedNotifications = () => {
  const [isHydrated, setIsHydrated] = useState(
    useNotifications.persist.hasHydrated(),
  )

  useEffect(() => {
    return useNotifications.persist.onFinishHydration(() => setIsHydrated(true))
  }, [])

  return isHydrated
}
