import notifee, {
  AndroidCategory,
  AndroidImportance,
  TriggerType,
} from "@notifee/react-native"
import {
  REST_TIMER_ACTIONS,
  REST_TIMER_DONE_ID,
} from "@/application/constants/notifications/rest-timer"
import { describeNextSet } from "@/application/helpers/notifications/rest-timer/describe-next-set"
import {
  REST_TIMER_CATEGORY_ID,
  REST_TIMER_CHANNEL,
  REST_TIMER_DATA,
  REST_TIMER_EXTRA_SECONDS,
} from "@/infrastructure/constants/notifications/rest-timer"

export async function scheduleDoneNotification(endsAt: number) {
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
