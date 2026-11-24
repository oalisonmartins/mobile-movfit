import { NOTIFICATIONS_COPY } from "@/copies/screens/notifications"
import { toast } from "@/lib/toast"

export const showNotificationError = () => {
  toast.error(NOTIFICATIONS_COPY.updateError)
}
