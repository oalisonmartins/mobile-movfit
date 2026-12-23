import { useMutation } from "@tanstack/react-query"
import { locationController } from "@/application/controllers/location-controller"
import { profileController } from "@/application/controllers/profile-controller"
import { invalidateAfterLocationChange } from "@/application/lib/query/optimistic/location"
import { useClimateLocation } from "@/application/stores/climate-location"

export function useEnableClimateLocation() {
  const setLastSyncedAt = useClimateLocation(({ actions }) => {
    return actions.setLastSyncedAt
  })

  return useMutation({
    mutationFn: () => {
      return locationController.enableClimate()
    },
    onSuccess: () => {
      setLastSyncedAt(new Date().toISOString())
      return invalidateAfterLocationChange()
    },
  })
}

export function useDisableClimateLocation() {
  const setLastSyncedAt = useClimateLocation(({ actions }) => {
    return actions.setLastSyncedAt
  })

  return useMutation({
    mutationFn: () => {
      return profileController.deleteLocation()
    },
    onSuccess: () => {
      setLastSyncedAt(null)
      return invalidateAfterLocationChange()
    },
  })
}
