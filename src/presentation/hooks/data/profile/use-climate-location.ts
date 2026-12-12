import { useMutation } from "@tanstack/react-query"
import { deviceLocationService } from "@/infrastructure/device/device-location-service"
import { DeleteLocationService } from "@/infrastructure/http/services/profile/delete-location-service"
import { UpdateLocationService } from "@/infrastructure/http/services/profile/update-location-service"
import { invalidateAfterLocationChange } from "@/infrastructure/lib/query/optimistic/location"
import { useClimateLocation } from "@/presentation/stores/climate-location"

export class LocationPermissionDeniedError extends Error {}

const enableClimate = async () => {
  const isGranted = await deviceLocationService.requestPermission()

  if (!isGranted) throw new LocationPermissionDeniedError()

  const position = await deviceLocationService.getApproximatePosition()

  await new UpdateLocationService().execute(position)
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
    mutationFn: () => new DeleteLocationService().execute(),
    onSuccess: () => {
      setLastSyncedAt(null)
      return invalidateAfterLocationChange()
    },
  })
}
