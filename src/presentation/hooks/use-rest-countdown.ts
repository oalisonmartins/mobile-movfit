import * as Haptics from "expo-haptics"
import { useEffect, useState } from "react"
import { useWorkoutSession } from "@/application/stores/workout-session"

const TICK_IN_MS = 250
const MILLISECONDS_IN_SECOND = 1000

export function useRestCountdown() {
  const restTimer = useWorkoutSession(({ state }) => {
    return state.restTimer
  })
  const completeRest = useWorkoutSession(({ actions }) => {
    return actions.completeRest
  })
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (!restTimer) {
      return
    }

    setNow(Date.now())

    const intervalId = setInterval(() => {
      const currentTime = Date.now()

      setNow(currentTime)

      if (currentTime >= restTimer.endsAt) {
        completeRest()
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning)
      }
    }, TICK_IN_MS)

    return () => {
      clearInterval(intervalId)
    }
  }, [restTimer, completeRest])

  if (!restTimer || now >= restTimer.endsAt) {
    return null
  }

  const remainingSeconds = Math.ceil(
    (restTimer.endsAt - now) / MILLISECONDS_IN_SECOND,
  )

  return {
    remainingSeconds,
    progress:
      restTimer.durationInSeconds > 0
        ? remainingSeconds / restTimer.durationInSeconds
        : 0,
  }
}
