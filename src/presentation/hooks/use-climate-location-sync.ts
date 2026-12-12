import { useQuery } from "@tanstack/react-query"
import { useEffect } from "react"
import { AppState } from "react-native"
import { deviceLocationService } from "@/infrastructure/device/device-location-service"
import { DeleteLocationService } from "@/infrastructure/http/services/profile/delete-location-service"
import { GetProfileService } from "@/infrastructure/http/services/profile/get-profile-service"
import { UpdateLocationService } from "@/infrastructure/http/services/profile/update-location-service"
import { keys } from "@/infrastructure/lib/query/keys"
import { invalidateAfterLocationChange } from "@/infrastructure/lib/query/optimistic/location"
import { useClimateLocation } from "@/presentation/stores/climate-location"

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
      await new DeleteLocationService().execute()
      setLastSyncedAt(null)
      await invalidateAfterLocationChange()
      return
    }

    if (!isDue(lastSyncedAt)) return

    const position = await deviceLocationService.getApproximatePosition()

    await new UpdateLocationService().execute(position)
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
    queryFn: () => new GetProfileService().execute(),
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
