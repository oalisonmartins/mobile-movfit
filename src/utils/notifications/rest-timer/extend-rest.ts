import { REST_TIMER_EXTRA_SECONDS } from "@/constants/notifications/rest-timer"
import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { scheduleRestTimerNotifications } from "./schedule-rest-timer-notifications"

export const extendRest = async () => {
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
