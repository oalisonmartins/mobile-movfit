import "@/infrastructure/lib/unistyles"
import notifee from "@notifee/react-native"
import { handleNotificationEvent } from "@/utils/notifications/handle-notification-event"
import { handleRestTimerEvent } from "@/utils/notifications/rest-timer/handle-rest-timer-event"

import "expo-router/entry"

notifee.onBackgroundEvent(async event => {
  if (await handleRestTimerEvent(event)) {
    return
  }

  await handleNotificationEvent(event)
})
