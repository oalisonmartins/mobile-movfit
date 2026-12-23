import { profileController } from "@/application/controllers/profile-controller"
import { invalidateAfterLocationChange } from "@/application/lib/query/optimistic/location"
import { useClimateLocation } from "@/application/stores/climate-location"
import { deviceLocationAdapter } from "@/infrastructure/device/device-location-adapter"
import type { ApproximateLocation } from "@/shared/types/location"

const SYNC_INTERVAL_IN_MS = 24 * 60 * 60 * 1000

function isDue(lastSyncedAt: string | null) {
  return (
    lastSyncedAt === null ||
    Date.now() - new Date(lastSyncedAt).getTime() >= SYNC_INTERVAL_IN_MS
  )
}

export class LocationPermissionDeniedError extends Error {}

interface DeviceLocationAdapter {
  hasPermission(): Promise<boolean>
  requestPermission(): Promise<boolean>
  getApproximatePosition(): Promise<ApproximateLocation>
  openSettings(): Promise<void>
}

export class LocationController {
  constructor(
    private readonly adapter: DeviceLocationAdapter,
    private readonly profile: Pick<
      typeof profileController,
      "deleteLocation" | "updateLocation"
    >,
  ) {}

  openSettings() {
    return this.adapter.openSettings()
  }

  async enableClimate() {
    const isGranted = await this.adapter.requestPermission()

    if (!isGranted) {
      throw new LocationPermissionDeniedError()
    }

    const position = await this.adapter.getApproximatePosition()

    await this.profile.updateLocation(position)
  }

  async syncLocation() {
    const {
      state: { lastSyncedAt },
      actions: { setLastSyncedAt },
    } = useClimateLocation.getState()

    try {
      const isGranted = await this.adapter.hasPermission()

      if (!isGranted) {
        await this.profile.deleteLocation()
        setLastSyncedAt(null)
        await invalidateAfterLocationChange()
        return
      }

      if (!isDue(lastSyncedAt)) {
        return
      }

      const position = await this.adapter.getApproximatePosition()

      await this.profile.updateLocation(position)
      setLastSyncedAt(new Date().toISOString())
    } catch {
      return
    }
  }
}

export const locationController = new LocationController(
  deviceLocationAdapter,
  profileController,
)
