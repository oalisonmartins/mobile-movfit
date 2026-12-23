import {
  LocationPermissionDeniedError,
  locationController,
} from "@/application/controllers/location-controller"
import {
  useDisableClimateLocation,
  useEnableClimateLocation,
} from "@/application/hooks/data/profile/use-climate-location"
import { useGetProfile } from "@/application/hooks/data/profile/use-get-profile"
import { useGetMe } from "@/application/hooks/data/user/use-get-me"
import { CLIMATE_COPY } from "@/presentation/copies/screens/climate"
import { toast } from "@/shared/lib/toast"

export function useClimateAdjustment() {
  const { data: me } = useGetMe()
  const profile = useGetProfile(me.id)
  const enableClimate = useEnableClimateLocation()
  const disableClimate = useDisableClimateLocation()
  const isPending = enableClimate.isPending || disableClimate.isPending

  function enable() {
    enableClimate.mutate(undefined, {
      onSuccess: () => {
        return toast.success(CLIMATE_COPY.enabled)
      },
      onError: error => {
        if (error instanceof LocationPermissionDeniedError) {
          toast.info(CLIMATE_COPY.permissionDenied, {
            action: {
              label: CLIMATE_COPY.openSettings,
              onClick: () => {
                return locationController.openSettings()
              },
            },
          })
          return
        }

        toast.error(CLIMATE_COPY.error)
      },
    })
  }

  function disable() {
    disableClimate.mutate(undefined, {
      onSuccess: () => {
        return toast.success(CLIMATE_COPY.disabled)
      },
      onError: () => {
        return toast.error(CLIMATE_COPY.error)
      },
    })
  }

  return {
    isEnabled: Boolean(profile.data?.locationUpdatedAt),
    isPending,
    onChange: (isEnabled: boolean) => {
      if (isPending) {
        return
      }
      if (isEnabled) {
        enable()
      } else disable()
    },
  }
}
