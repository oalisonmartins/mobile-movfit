import notifee from "@notifee/react-native"
import { handleNotificationEvent } from "@/utils/notifications/handle-notification-event"

notifee.onBackgroundEvent(async event => {
  await handleNotificationEvent(event)
})

import "expo-router/entry"
