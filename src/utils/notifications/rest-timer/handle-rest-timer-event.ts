import { type Event, EventType } from "@notifee/react-native"
import { REST_TIMER_ACTIONS } from "@/constants/notifications/rest-timer"
import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { extendRest } from "./extend-rest"
import { goToNextSet } from "./go-to-next-set"
import { isRestTimerNotification } from "./is-rest-timer-notification"
import { skipRest } from "./skip-rest"

export const handleRestTimerEvent = async ({ type, detail }: Event) => {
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
