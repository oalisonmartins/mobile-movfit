import { useEffect, useState } from "react"
import { usePreferences } from "@/stores/preferences"

export const useHydratedPreferences = () => {
  const [isHydrated, setIsHydrated] = useState(
    usePreferences.persist.hasHydrated(),
  )

  useEffect(() => {
    return usePreferences.persist.onFinishHydration(() => setIsHydrated(true))
  }, [])

  return isHydrated
}
