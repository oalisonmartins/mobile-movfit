import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { AppState } from "react-native"
import { keys } from "@/lib/query/keys"
import { invalidateAfterLocationChange } from "@/lib/query/optimistic/location"
import { deviceLocationService } from "@/services/device-location-service"
import { profileService } from "@/services/profile-service"
import { useClimateLocation } from "@/stores/climate-location"

const SYNC_INTERVAL_IN_MS = 24 * 60 * 60 * 1000

const isDue = (lastSyncedAt: string | null) =>
  lastSyncedAt === null ||
  Date.now() - new Date(lastSyncedAt).getTime() >= SYNC_INTERVAL_IN_MS

const syncLocation = async () => {
  const {
    state: { lastSyncedAt },
    actions: { setLastSyncedAt },
  } = useClimateLocation.getState()

  try {
    const isGranted = await deviceLocationService.hasPermission()

    if (!isGranted) {
      await profileService.deleteLocation()
      setLastSyncedAt(null)
      await invalidateAfterLocationChange()
      return
    }

    if (!isDue(lastSyncedAt)) return

    const position = await deviceLocationService.getApproximatePosition()

    await profileService.updateLocation(position)
    setLastSyncedAt(new Date().toISOString())
  } catch {
    return
  }
}

interface ClimateLocationSyncParams {
  enabled: boolean
  userId: string | undefined
}

export const useClimateLocationSync = ({
  enabled,
  userId,
}: ClimateLocationSyncParams) => {
  const profile = useQuery({
    queryKey: keys.users.profile(userId ?? ""),
    queryFn: profileService.getProfile,
    enabled: enabled && userId !== undefined,
  })
  const isClimateEnabled = Boolean(profile.data?.locationUpdatedAt)
  const isActive = enabled && isClimateEnabled

  useEffect(() => {
    if (!isActive) return

    void syncLocation()

    const subscription = AppState.addEventListener("change", state => {
      if (state === "active") void syncLocation()
    })

    return () => subscription.remove()
  }, [isActive])
}
