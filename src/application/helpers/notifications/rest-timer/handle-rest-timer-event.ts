import { type Event, EventType } from "@notifee/react-native"
import { REST_TIMER_ACTIONS } from "@/application/constants/notifications/rest-timer"
import { isRestTimerNotification } from "@/application/helpers/notifications/rest-timer/is-rest-timer-notification"
import { useWorkoutSession } from "@/application/stores/workout-session"
import { extendRest } from "./extend-rest"
import { goToNextSet } from "./go-to-next-set"
import { skipRest } from "./skip-rest"

export async function handleRestTimerEvent({ type, detail }: Event) {
  if (!isRestTimerNotification(detail.notification)) {
    return false
  }

  if (!useWorkoutSession.persist.hasHydrated()) {
    await useWorkoutSession.persist.rehydrate()
  }

  if (
    type === EventType.ACTION_PRESS &&
    detail.pressAction?.id === REST_TIMER_ACTIONS.extend
  ) {
    await extendRest()
  }

  if (
    type === EventType.ACTION_PRESS &&
    detail.pressAction?.id === REST_TIMER_ACTIONS.skip
  ) {
    await skipRest()
  }

  if (
    type === EventType.PRESS ||
    (type === EventType.ACTION_PRESS &&
      detail.pressAction?.id === REST_TIMER_ACTIONS.nextSet)
  ) {
    await goToNextSet()
  }

  return true
}
