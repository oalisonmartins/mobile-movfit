import notifee, { AndroidImportance } from "@notifee/react-native"
import { Platform } from "react-native"
import {
  REST_TIMER_ACTIONS,
  REST_TIMER_PROGRESS_ID,
} from "@/application/constants/notifications/rest-timer"
import { describeNextSet } from "@/application/helpers/notifications/rest-timer/describe-next-set"
import {
  REST_TIMER_DATA,
  REST_TIMER_EXTRA_SECONDS,
  REST_TIMER_PROGRESS_CHANNEL,
} from "@/infrastructure/constants/notifications/rest-timer"

export async function showProgressNotification(endsAt: number) {
  if (Platform.OS !== "android") {
    return
  }

  const channelId = await notifee.createChannel({
    ...REST_TIMER_PROGRESS_CHANNEL,
    importance: AndroidImportance.LOW,
  })

  await notifee.displayNotification({
    id: REST_TIMER_PROGRESS_ID,
    title: "Descansando",
    body: describeNextSet(),
    data: REST_TIMER_DATA,
    android: {
      channelId,
      ongoing: true,
      onlyAlertOnce: true,
      showChronometer: true,
      chronometerDirection: "down",
      timestamp: endsAt,
      timeoutAfter: Math.max(endsAt - Date.now(), 0),
      pressAction: { id: "default", launchActivity: "default" },
      actions: [
        {
          title: `+${REST_TIMER_EXTRA_SECONDS}s`,
          pressAction: { id: REST_TIMER_ACTIONS.extend },
        },
        {
          title: "Pular descanso",
          pressAction: { id: REST_TIMER_ACTIONS.skip },
        },
      ],
    },
  })
}
