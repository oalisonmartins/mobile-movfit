import { useNotificationsScreen } from "@/presentation/hooks/screens/notifications"
import { NotificationsScreen } from "@/presentation/screens/notifications/notifications"

export default function NotificationsContainer() {
  const notifications = useNotificationsScreen()
  return <NotificationsScreen {...notifications} />
}
