import { Event, EventType } from "@notifee/react-native"
import { REST_TIMER_ACTIONS } from "@/application/constants/notifications/rest-timer"
import { isRestTimerNotification } from "./is-rest-timer-notification"

export function shouldOpenWorkoutSessionAfterRestTimerEvent({
  type,
  detail,
}: Event) {
  const isNextSetPress =
    type === EventType.PRESS ||
    (type === EventType.ACTION_PRESS &&
      detail.pressAction?.id === REST_TIMER_ACTIONS.nextSet)

  if (isRestTimerNotification(detail.notification) && isNextSetPress) {
    return true
  }

  return false
}
