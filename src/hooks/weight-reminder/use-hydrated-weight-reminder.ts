import { useEffect, useState } from "react"
import { useWeightReminder } from "@/stores/weight-reminder"

export const useHydratedWeightReminder = () => {
  const [isHydrated, setIsHydrated] = useState(
    useWeightReminder.persist.hasHydrated(),
  )

  useEffect(() => {
    return useWeightReminder.persist.onFinishHydration(() =>
      setIsHydrated(true),
    )
  }, [])

  return isHydrated
}
