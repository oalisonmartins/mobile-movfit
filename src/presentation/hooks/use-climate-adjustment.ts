import { deviceLocationService } from "@/infrastructure/device/device-location-service"
import { toast } from "@/infrastructure/lib/toast"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import {
  LocationPermissionDeniedError,
  useDisableClimateLocation,
  useEnableClimateLocation,
} from "@/presentation/hooks/data/profile/use-climate-location"
import { useProfile } from "@/presentation/hooks/data/profile/use-profile"
import { useMe } from "@/presentation/hooks/data/user/use-me"

export const useClimateAdjustment = () => {
  const { data: me } = useMe()
  const profile = useProfile(me.id)
  const enableClimate = useEnableClimateLocation()
  const disableClimate = useDisableClimateLocation()
  const isPending = enableClimate.isPending || disableClimate.isPending

  const enable = () =>
    enableClimate.mutate(undefined, {
      onSuccess: () => toast.success(CLIMATE_COPY.enabled),
      onError: error => {
        if (error instanceof LocationPermissionDeniedError) {
          toast.info(CLIMATE_COPY.permissionDenied, {
            action: {
              label: CLIMATE_COPY.openSettings,
              onClick: deviceLocationService.openSettings,
            },
          })
          return
        }

        toast.error(CLIMATE_COPY.error)
      },
    })

  const disable = () =>
    disableClimate.mutate(undefined, {
      onSuccess: () => toast.success(CLIMATE_COPY.disabled),
      onError: () => toast.error(CLIMATE_COPY.error),
    })

  return {
    isEnabled: Boolean(profile.data?.locationUpdatedAt),
    isPending,
    onChange: (isEnabled: boolean) => {
      if (isPending) return
      if (isEnabled) enable()
      else disable()
    },
  }
}
