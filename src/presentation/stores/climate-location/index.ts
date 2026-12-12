import { createPersistedStore } from "@/infrastructure/storage/create-persisted-store"
import { ClimateLocationStore } from "./types"

export const CLIMATE_LOCATION_STORE_KEY = "@movfit:climate-location"

export const useClimateLocation = createPersistedStore<ClimateLocationStore>()(
  set => ({
    state: {
      lastSyncedAt: null,
    },
    actions: {
      setLastSyncedAt: lastSyncedAt =>
        set({
          state: {
            lastSyncedAt,
          },
        }),
    },
  }),
  {
    name: CLIMATE_LOCATION_STORE_KEY,
    isUserData: true,
    partialize: ({ state }) => ({ state }),
  },
)
