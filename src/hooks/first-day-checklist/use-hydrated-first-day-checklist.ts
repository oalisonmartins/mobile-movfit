import { useEffect, useState } from "react"
import { useFirstDayChecklist } from "@/stores/first-day-checklist"

export const useHydratedFirstDayChecklist = () => {
  const [isHydrated, setIsHydrated] = useState(
    useFirstDayChecklist.persist.hasHydrated(),
  )

  useEffect(() => {
    return useFirstDayChecklist.persist.onFinishHydration(() =>
      setIsHydrated(true),
    )
  }, [])

  return isHydrated
}
