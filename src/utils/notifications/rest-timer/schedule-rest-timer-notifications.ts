import notifee, {
  AndroidCategory,
  AndroidImportance,
  TriggerType,
} from "@notifee/react-native"
import { Platform } from "react-native"
import {
  REST_TIMER_ACTIONS,
  REST_TIMER_CATEGORY_ID,
  REST_TIMER_CHANNEL,
  REST_TIMER_DONE_ID,
  REST_TIMER_EXTRA_SECONDS,
  REST_TIMER_PROGRESS_CHANNEL,
  REST_TIMER_PROGRESS_ID,
} from "@/constants/notifications/rest-timer"
import { hasNotificationPermission } from "../has-notification-permission"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"
import { describeNextSet } from "./describe-next-set"

const REST_TIMER_DATA = { kind: "rest-timer" }

const showProgressNotification = async (endsAt: number) => {
  if (Platform.OS !== "android") return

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

const scheduleDoneNotification = async (endsAt: number) => {
  const channelId = await notifee.createChannel({
    ...REST_TIMER_CHANNEL,
    importance: AndroidImportance.HIGH,
    vibration: true,
  })

  await notifee.setNotificationCategories([
    {
      id: REST_TIMER_CATEGORY_ID,
      actions: [
        {
          id: REST_TIMER_ACTIONS.nextSet,
          title: "Ir para a próxima série",
          foreground: true,
        },
        {
          id: REST_TIMER_ACTIONS.extend,
          title: `+${REST_TIMER_EXTRA_SECONDS}s`,
        },
      ],
    },
  ])

  await notifee.createTriggerNotification(
    {
      id: REST_TIMER_DONE_ID,
      title: "Descanso concluído",
      body: describeNextSet(),
      data: REST_TIMER_DATA,
      ios: { categoryId: REST_TIMER_CATEGORY_ID, sound: "default" },
      android: {
        channelId,
        category: AndroidCategory.ALARM,
        pressAction: {
          id: REST_TIMER_ACTIONS.nextSet,
          launchActivity: "default",
        },
        actions: [
          {
            title: "Ir para a próxima série",
            pressAction: {
              id: REST_TIMER_ACTIONS.nextSet,
              launchActivity: "default",
            },
          },
          {
            title: `+${REST_TIMER_EXTRA_SECONDS}s`,
            pressAction: { id: REST_TIMER_ACTIONS.extend },
          },
        ],
      },
    },
    { type: TriggerType.TIMESTAMP, timestamp: endsAt },
  )
}

export const scheduleRestTimerNotifications = async (endsAt: number) => {
  await cancelRestTimerNotifications()

  if (endsAt <= Date.now() || !(await hasNotificationPermission())) return

  await showProgressNotification(endsAt)
  await scheduleDoneNotification(endsAt)
}
