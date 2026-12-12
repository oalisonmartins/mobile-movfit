import useNotifications from "@/presentation/hooks/screens/use-notifications"
import { NotificationsScreen } from "@/presentation/screens/notifications"

const NotificationsContainer = () => {
  const notifications = useNotifications()

  return <NotificationsScreen {...notifications} />
}

export default NotificationsContainer
