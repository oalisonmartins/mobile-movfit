import useNotifications from "@/hooks/useNotifications"
import { NotificationsScreen } from "@/screens/notifications"

const NotificationsContainer = () => {
  const notifications = useNotifications()

  return <NotificationsScreen {...notifications} />
}

export default NotificationsContainer
