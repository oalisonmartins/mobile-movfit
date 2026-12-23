import { NOTIFICATIONS_COPY } from "@/presentation/copies/screens/notifications"
import { toast } from "@/shared/lib/toast"

export function showNotificationError() {
  toast.error(NOTIFICATIONS_COPY.updateError)
}
