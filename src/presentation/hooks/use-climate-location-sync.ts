import { useEffect } from "react"
import { AppState } from "react-native"
import { locationController } from "@/application/controllers/location-controller"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"

interface ClimateLocationSyncParams {
  enabled: boolean
  userId: string | undefined
}

export function useClimateLocationSync({
  enabled,
  userId,
}: ClimateLocationSyncParams) {
  const profile = useGetProfile(userId ?? "", enabled && userId !== undefined)
  const isClimateEnabled = Boolean(profile.data?.locationUpdatedAt)
  const isActive = enabled && isClimateEnabled

  useEffect(() => {
    if (!isActive) {
      return
    }

    void locationController.syncLocation()

    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") {
        void locationController.syncLocation()
      }
    })

    return () => {
      subscription.remove()
    }
  }, [isActive])
}
