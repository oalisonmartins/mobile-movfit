import { toast } from "@/infrastructure/lib/toast"
import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"

export const showNotificationError = () => {
  toast.error(NOTIFICATIONS_COPY.updateError)
}
