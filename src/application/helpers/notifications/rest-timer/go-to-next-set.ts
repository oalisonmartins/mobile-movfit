import { useWorkoutSession } from "@/application/stores/workout-session"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"

export async function goToNextSet() {
  const {
    actions: { finishRest, goToNextSet },
  } = useWorkoutSession.getState()

  finishRest()
  goToNextSet()

  await cancelRestTimerNotifications()
}
