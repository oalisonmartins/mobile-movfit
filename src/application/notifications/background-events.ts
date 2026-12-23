import notifee from "@notifee/react-native"
import { notificationController } from "@/application/controllers/notification-controller"

notifee.onBackgroundEvent(async event => {
  if (await notificationController.handleRestTimerEvent(event)) {
    return
  }
  await notificationController.handleNotificationEvent(event)
})
