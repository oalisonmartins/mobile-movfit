import { useWorkoutSession } from "@/presentation/stores/workout-session"
import { cancelRestTimerNotifications } from "./cancel-rest-timer-notifications"

export const skipRest = async () => {
  const {
    actions: { finishRest },
  } = useWorkoutSession.getState()

  finishRest()

  await cancelRestTimerNotifications()
}
