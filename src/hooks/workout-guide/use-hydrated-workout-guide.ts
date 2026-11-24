import { useEffect, useState } from "react"
import { useWorkoutGuide } from "@/stores/workout-guide"

export const useHydratedWorkoutGuide = () => {
  const [isHydrated, setIsHydrated] = useState(
    useWorkoutGuide.persist.hasHydrated(),
  )

  useEffect(() => {
    return useWorkoutGuide.persist.onFinishHydration(() => setIsHydrated(true))
  }, [])

  return isHydrated
}
