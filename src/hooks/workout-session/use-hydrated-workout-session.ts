import { useEffect, useState } from "react"
import { useWorkoutSession } from "@/stores/workout-session"

export const useHydratedWorkoutSession = () => {
  const [isHydrated, setIsHydrated] = useState(
    useWorkoutSession.persist.hasHydrated(),
  )

  useEffect(() => {
    return useWorkoutSession.persist.onFinishHydration(() =>
      setIsHydrated(true),
    )
  }, [])

  return isHydrated
}
