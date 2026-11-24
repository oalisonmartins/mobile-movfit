import useNotifications from "@/hooks/screens/use-notifications"
import { NotificationsScreen } from "@/screens/notifications"

const NotificationsContainer = () => {
  const notifications = useNotifications()

  return <NotificationsScreen {...notifications} />
}

export default NotificationsContainer
