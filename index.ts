import "@/lib/unistyles"
import notifee from "@notifee/react-native"
import { handleNotificationEvent } from "@/utils/notifications/handle-notification-event"
import { handleRestTimerEvent } from "@/utils/notifications/rest-timer/handle-rest-timer-event"

notifee.onBackgroundEvent(async event => {
  if (await handleRestTimerEvent(event)) return

  await handleNotificationEvent(event)
})

import "expo-router/entry"
