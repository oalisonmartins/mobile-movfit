import { useWorkoutSession } from "@/application/stores/workout-session"
import { REST_TIMER_EXTRA_SECONDS } from "@/infrastructure/constants/notifications/rest-timer"
import { scheduleRestTimerNotifications } from "./schedule-rest-timer-notifications"

export async function extendRest() {
  const {
    state: { restTimer },
    actions: { extendRest, startRest },
  } = useWorkoutSession.getState()

  if (restTimer && restTimer.endsAt > Date.now()) {
    extendRest(REST_TIMER_EXTRA_SECONDS)
  } else {
    startRest(REST_TIMER_EXTRA_SECONDS)
  }

  const {
    state: { restTimer: nextRestTimer },
  } = useWorkoutSession.getState()

  if (nextRestTimer) {
    await scheduleRestTimerNotifications(nextRestTimer.endsAt)
  }
}
