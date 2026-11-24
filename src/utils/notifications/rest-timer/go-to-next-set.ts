import { useWorkoutSession } from "@/stores/workout-session"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"

export const goToNextSet = async () => {
  const {
    actions: { finishRest, goToNextSet },
  } = useWorkoutSession.getState()

  finishRest()
  goToNextSet()

  await cancelRestTimerNotifications()
}
