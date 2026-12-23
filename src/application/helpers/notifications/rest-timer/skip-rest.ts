import { useWorkoutSession } from "@/application/stores/workout-session"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"

export async function skipRest() {
  const {
    actions: { finishRest },
  } = useWorkoutSession.getState()

  finishRest()

  await cancelRestTimerNotifications()
}
