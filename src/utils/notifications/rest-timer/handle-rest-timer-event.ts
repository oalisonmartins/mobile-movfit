import { type Event, EventType } from "@notifee/react-native"
import {
  REST_TIMER_ACTIONS,
  REST_TIMER_EXTRA_SECONDS,
} from "@/constants/notifications"
import { ensureSessionHydrated, useWorkoutSessionStore } from "@/stores/workout"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"
import { isRestTimerNotification } from "./is-rest-timer-notification"
import { scheduleRestTimerNotifications } from "./schedule-rest-timer-notifications"

const extendRest = async () => {
  const store = useWorkoutSessionStore.getState()
  const { restTimer } = store

  if (restTimer && restTimer.endsAt > Date.now()) {
    store.extendRest(REST_TIMER_EXTRA_SECONDS)
  } else {
    store.startRest(REST_TIMER_EXTRA_SECONDS)
  }

  const nextRestTimer = useWorkoutSessionStore.getState().restTimer

  if (nextRestTimer) {
    await scheduleRestTimerNotifications(nextRestTimer.endsAt)
  }
}

const goToNextSet = async () => {
  const store = useWorkoutSessionStore.getState()

  store.finishRest()
  store.goToNextSet()
  await cancelRestTimerNotifications()
}

const skipRest = async () => {
  useWorkoutSessionStore.getState().finishRest()
  await cancelRestTimerNotifications()
}

export const handleRestTimerEvent = async ({ type, detail }: Event) => {
  if (!isRestTimerNotification(detail.notification)) return false

  await ensureSessionHydrated()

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

export const shouldOpenSessionAfterRestTimerEvent = ({ type, detail }: Event) =>
  isRestTimerNotification(detail.notification) &&
  (type === EventType.PRESS ||
    (type === EventType.ACTION_PRESS &&
      detail.pressAction?.id === REST_TIMER_ACTIONS.nextSet))
