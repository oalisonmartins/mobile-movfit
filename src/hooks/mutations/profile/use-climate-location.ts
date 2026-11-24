import { useMutation } from "@tanstack/react-query"
import { invalidateAfterLocationChange } from "@/lib/query/optimistic/location"
import { deviceLocationService } from "@/services/device-location-service"
import { profileService } from "@/services/profile-service"
import { useClimateLocation } from "@/stores/climate-location"

export class LocationPermissionDeniedError extends Error {}

const enableClimate = async () => {
  const isGranted = await deviceLocationService.requestPermission()

  if (!isGranted) throw new LocationPermissionDeniedError()

  const position = await deviceLocationService.getApproximatePosition()

  await profileService.updateLocation(position)
}

export const useEnableClimateLocation = () => {
  const setLastSyncedAt = useClimateLocation(
    ({ actions }) => actions.setLastSyncedAt,
  )

  return useMutation({
    mutationFn: enableClimate,
    onSuccess: () => {
      setLastSyncedAt(new Date().toISOString())
      return invalidateAfterLocationChange()
    },
  })
}

export const useDisableClimateLocation = () => {
  const setLastSyncedAt = useClimateLocation(
    ({ actions }) => actions.setLastSyncedAt,
  )

  return useMutation({
    mutationFn: profileService.deleteLocation,
    onSuccess: () => {
      setLastSyncedAt(null)
      return invalidateAfterLocationChange()
    },
  })
}
